import registerEquipment from '../../registerEquipment';

export default registerEquipment({
    mountain_helicopter_bucket: {
        id: 'mountain_helicopter_bucket',
        caption: "Godet porteur d'eau",
        size: 10,
        credits: 25_000,
        coins: 10,
        staff: { min: 0 },
    },
    mountain_helicopter_rescue_lift: {
        id: 'mountain_helicopter_rescue_lift',
        caption: 'Ascenseur de secours en montagne',
        size: 10,
        credits: 25_000,
        coins: 10,
        staff: { min: 0 },
    },
});
