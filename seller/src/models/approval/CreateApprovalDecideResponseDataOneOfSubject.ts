import { exists, mapValues } from '../../runtime.ts';
export interface CreateApprovalDecideResponseDataOneOfSubject {
  listingId?: string | null;
  orderId?: string | null;
  itemId?: string | null;
  platform?: string | null;
}

export function CreateApprovalDecideResponseDataOneOfSubjectFromJSON(json: any): CreateApprovalDecideResponseDataOneOfSubject {
  return CreateApprovalDecideResponseDataOneOfSubjectFromJSONTyped(json, false);
}

export function CreateApprovalDecideResponseDataOneOfSubjectFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateApprovalDecideResponseDataOneOfSubject {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'itemId': !exists(json, 'itemId') ? undefined : json['itemId'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
  };
}

export function CreateApprovalDecideResponseDataOneOfSubjectToJSON(value?: CreateApprovalDecideResponseDataOneOfSubject | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'orderId': value.orderId,
    'itemId': value.itemId,
    'platform': value.platform,
  };
}

