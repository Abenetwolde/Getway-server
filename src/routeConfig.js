module.exports = [
    {
        method: 'POST',
        path: '/inventory/receive',
        scope: 'inventory.write',
        target: 'INVENTORY_SERVICE'
    },
    {
        method: 'POST',
        path: '/inventory/reserve',
        scope: 'inventory.reserve',
        target: 'INVENTORY_SERVICE'
    },
    {
        method: 'POST',
        path: '/inventory/issue',
        scope: 'inventory.issue',
        target: 'INVENTORY_SERVICE'
    },
    {
        method: 'GET',
        path: '/inventory',
        scope: 'inventory.read',
        target: 'INVENTORY_SERVICE'
    }
];
