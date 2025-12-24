using capm.app as db from '../db/schema';

@path: 'request'
service RequestService {

    @odata.draft.enabled
    entity RequestHeaders as projection on db.RequestHeaders;

    entity RequestItems as projection on db.RequestItems;

}