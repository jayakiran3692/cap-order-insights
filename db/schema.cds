namespace capm.app;

using { cuid, managed } from '@sap/cds/common';

@restrict: [
  { grant: ['READ'], to: 'VIEWER' },
  { grant: ['READ', 'CREATE', 'UPDATE', 'DELETE'], to: 'ADMIN' }
]
entity RequestHeaders : cuid, managed {
    @mandatory
    @title: 'Request Name'
    requestName     : String(100);

    @mandatory
    @title: 'Request Type'
    requestType     : String(50);

    @mandatory
    @label: 'Status'
    status          : String(20);

    @mandatory
    @assert.range: [1, 5]
    priority        : Integer;

    @label: 'Created By User'
    createdByUser   : String(80);

    items           : Composition of many RequestItems
                        on items.parent = $self;
}

@restrict: [
  { grant: ['READ'], to: 'VIEWER' },
  { grant: ['READ', 'CREATE', 'UPDATE', 'DELETE'], to: 'ADMIN' }
]
entity RequestItems : cuid, managed {
    parent          : Association to RequestHeaders;

    @mandatory
    @title: 'Item Name'
    itemName        : String(100);

    @mandatory
    @label: 'Item Category'
    itemCategory    : String(50);

    @mandatory
    @assert.range: [1, 1000]
    quantity        : Integer;

    @assert.range: [1, 10240]
    payloadSizeKB   : Integer;
}