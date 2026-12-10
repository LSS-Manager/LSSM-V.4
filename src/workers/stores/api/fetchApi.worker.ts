import {
    type SmallBuildingsMap,
    updateBuildingTypeIfSmall,
} from '@workers/stores/api/buildings.worker';
import TypedWorker, { type WorkerSelf } from '@workers/TypedWorker';

import checkRequestInit from '../../../importableScripts/checkRequestInit';

import type { Building } from 'typings/Building';
import type { SchoolingAPI } from 'typings/api/Schoolings';
import type { Vehicle } from 'typings/Vehicle';
import type { APIKey, APIs } from '@stores/api';

type ApiFetchResults = APIs & {
    vehicles: Vehicle[];
    buildings: Building[];
    alliance_buildings: Building[];
    schoolings: SchoolingAPI;
    alliance_schoolings: SchoolingAPI;
};

interface Storage {
    lastUpdates: Map<APIKey, number>;
    apiStorage: Partial<APIs>;
}

const scripts = { checkRequestInit, updateBuildingTypeIfSmall } as const;

class FetchApiWorker extends TypedWorker<
    Storage,
    [api: APIKey, init: RequestInit, smallBuildingsMap: SmallBuildingsMap],
    Promise<APIs[APIKey]>,
    typeof scripts
> {
    constructor() {
        super(
            'api/fetch.worker',
            async <Api extends APIKey>(
                self: WorkerSelf<Storage, typeof scripts>,
                api: Api,
                init: RequestInit,
                smallBuildingsMap: SmallBuildingsMap
            ): Promise<APIs[Api]> => {
                // this is not the 5 Minutes used in API store to avoid issues with different transaction times etc.
                const API_UPDATE_AFTER = [
                    'schoolings',
                    'alliance_schoolings',
                ].includes(api)
                    ? 30 * 1000 // 30 seconds for schoolings
                    : 4.5 * 60 * 1000; // 4 Minutes and 30 seconds

                // init the last updates map if it doesn't exist
                self.lastUpdates ??= new Map<APIKey, number>();
                self.apiStorage ??= {};

                // if the API has been fetched in the last 4.5 minutes, return the stored result
                const stored = self.apiStorage[api];
                if (
                    stored &&
                    (self.lastUpdates.get(api) ?? 0) >
                        Date.now() - API_UPDATE_AFTER
                )
                    return Promise.resolve(stored);

                self.checkRequestInit(init);

                const postProcessFetch = (res: ApiFetchResults[Api]) => {
                    // we want to store vehicles and buildings by ID for easier access
                    // TODO: Remove Array.isArray check and casts when Typescript extends oneof is available
                    if (
                        Array.isArray(res) &&
                        (api === 'vehicles' ||
                            api === 'buildings' ||
                            api === 'alliance_buildings')
                    ) {
                        // @ts-expect-error unfortunately, typescript doesn't understand that we're filtering here (we need the extends oneof!)
                        const byId: APIs[Api] = {};
                        for (const item of res) {
                            if ('small_building' in item) {
                                byId[item.id] = self.updateBuildingTypeIfSmall(
                                    item,
                                    smallBuildingsMap
                                );
                            } else {
                                byId[item.id] = item;
                            }
                        }
                        return byId;
                    } else if (
                        'result' in res &&
                        (api === 'schoolings' || api === 'alliance_schoolings')
                    ) {
                        return res.result as APIs[Api];
                    }

                    return res;
                };

                // vehicles: use the paged API v2 (/api/v2/vehicles) to avoid
                // timeouts / 503s when the user owns a huge amount of vehicles
                const fetchApi = async (): Promise<ApiFetchResults[Api]> => {
                    if (api !== 'vehicles')
                        return fetch(
                            new URL(`/api/${api}`, location.origin),
                            init
                        ).then(res => res.json());

                    const vehicles: Vehicle[] = [];
                    let next: string | null = '/api/v2/vehicles';
                    while (next) {
                        const res: {
                            result: Vehicle[];
                            paging?: { next_page?: string };
                        } = await fetch(
                            new URL(next, location.origin),
                            init
                        ).then(r => {
                            if (!r.ok)
                                throw new Error(
                                    `Vehicle API page failed: ${r.status}`
                                );
                            return r.json();
                        });
                        for (const vehicle of res.result)
                            vehicles.push(vehicle);
                        next = res.paging?.next_page ?? null;
                    }
                    return vehicles as ApiFetchResults[Api];
                };

                return fetchApi()
                    .then((res: ApiFetchResults[Api]) => postProcessFetch(res))
                    .then(result => {
                        self.apiStorage[api] = result;
                        self.lastUpdates.set(api, Date.now());
                        return result;
                    });
            },
            scripts
        );
    }

    // we're overriding the run method so that we can have a better and more explicit return type
    run<Api extends APIKey>(
        api: Api,
        init: RequestInit,
        smallBuildingsMap: SmallBuildingsMap
    ): Promise<Exclude<APIs[Api], null>> {
        // we unfortunately have to cast here explicitly
        return super.run(api, init, smallBuildingsMap) as Promise<
            Exclude<APIs[Api], null>
        >;
    }
}

export default new FetchApiWorker();
