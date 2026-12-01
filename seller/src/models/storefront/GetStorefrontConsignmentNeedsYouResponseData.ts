import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontConsignmentNeedsYouResponseDataDue,
  GetStorefrontConsignmentNeedsYouResponseDataDueFromJSON,
  GetStorefrontConsignmentNeedsYouResponseDataDueFromJSONTyped,
  GetStorefrontConsignmentNeedsYouResponseDataDueToJSON,
} from './GetStorefrontConsignmentNeedsYouResponseDataDue.ts';

export interface GetStorefrontConsignmentNeedsYouResponseData {
  due: Array<GetStorefrontConsignmentNeedsYouResponseDataDue>;
  pendingIntakes: number;
  dueItems: number;
}

export function GetStorefrontConsignmentNeedsYouResponseDataFromJSON(json: any): GetStorefrontConsignmentNeedsYouResponseData {
  return GetStorefrontConsignmentNeedsYouResponseDataFromJSONTyped(json, false);
}

export function GetStorefrontConsignmentNeedsYouResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentNeedsYouResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'due': ((json['due'] as Array<any>).map(GetStorefrontConsignmentNeedsYouResponseDataDueFromJSON)),
    'pendingIntakes': json['pendingIntakes'],
    'dueItems': json['dueItems'],
  };
}

export function GetStorefrontConsignmentNeedsYouResponseDataToJSON(value?: GetStorefrontConsignmentNeedsYouResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'due': ((value.due as Array<any>).map(GetStorefrontConsignmentNeedsYouResponseDataDueToJSON)),
    'pendingIntakes': value.pendingIntakes,
    'dueItems': value.dueItems,
  };
}

