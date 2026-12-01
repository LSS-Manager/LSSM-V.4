import registerEquipment from '../../registerEquipment';

export default registerEquipment({
    mountain_helicopter_rescue_lift: {
        id: 'mountain_helicopter_rescue_lift',
        caption: 'Cesto-maca',
        size: 20,
        credits: 25_000,
        coins: 10,
        staff: { min: 0 },
    },
    mountain_height_rescue: {
        id: 'mountain_height_rescue',
        caption: 'ESM',
        size: 10,
        credits: 8000,
        coins: 10,
        staff: { min: 0 },
    },
    mountain_paramedic: {
        id: 'mountain_paramedic',
        caption: 'Paramédico de Montanha',
        size: 15,
        credits: 10_000,
        coins: 10,
        staff: { min: 0 },
    },
});
