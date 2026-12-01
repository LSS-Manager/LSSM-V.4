import registerEquipment from '../../registerEquipment';

export default registerEquipment({
    mountain_height_rescue: {
        id: 'mountain_height_rescue',
        caption: 'Klatreutstyr',
        size: 15,
        credits: 8000,
        coins: 10,
        staff: { min: 0 },
    },
    mountain_paramedic: {
        id: 'mountain_paramedic',
        caption: 'Fjellambulansearbeider',
        size: 10,
        credits: 10_000,
        coins: 25,
        staff: { min: 0 },
    },
});
