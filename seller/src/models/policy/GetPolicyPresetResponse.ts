import { exists, mapValues } from '../../runtime.ts';
import {
  GetPolicyPresetResponseApplications,
  GetPolicyPresetResponseApplicationsFromJSON,
  GetPolicyPresetResponseApplicationsFromJSONTyped,
  GetPolicyPresetResponseApplicationsToJSON,
} from './GetPolicyPresetResponseApplications.ts';
import {
  GetPolicyPresetResponseHistory,
  GetPolicyPresetResponseHistoryFromJSON,
  GetPolicyPresetResponseHistoryFromJSONTyped,
  GetPolicyPresetResponseHistoryToJSON,
} from './GetPolicyPresetResponseHistory.ts';
import {
  ListPolicyPresetsItem,
  ListPolicyPresetsItemFromJSON,
  ListPolicyPresetsItemFromJSONTyped,
  ListPolicyPresetsItemToJSON,
} from './ListPolicyPresetsItem.ts';

export interface GetPolicyPresetResponse {
  inherited?: boolean | null;
  preset: ListPolicyPresetsItem;
  kind: GetPolicyPresetResponseKindEnum;
  listingCount: number;
  applications: Array<GetPolicyPresetResponseApplications>;
  history: Array<GetPolicyPresetResponseHistory>;
}

export enum GetPolicyPresetResponseKindEnum {
  Shipping = 'shipping',
  Pricing = 'pricing',
  Return = 'return',
  Payment = 'payment'
}

export function GetPolicyPresetResponseFromJSON(json: any): GetPolicyPresetResponse {
  return GetPolicyPresetResponseFromJSONTyped(json, false);
}

export function GetPolicyPresetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPolicyPresetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inherited': !exists(json, 'inherited') ? undefined : json['inherited'],
    'preset': ListPolicyPresetsItemFromJSON(json['preset']),
    'kind': json['kind'],
    'listingCount': json['listingCount'],
    'applications': ((json['applications'] as Array<any>).map(GetPolicyPresetResponseApplicationsFromJSON)),
    'history': ((json['history'] as Array<any>).map(GetPolicyPresetResponseHistoryFromJSON)),
  };
}

export function GetPolicyPresetResponseToJSON(value?: GetPolicyPresetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inherited': value.inherited,
    'preset': ListPolicyPresetsItemToJSON(value.preset),
    'kind': value.kind,
    'listingCount': value.listingCount,
    'applications': ((value.applications as Array<any>).map(GetPolicyPresetResponseApplicationsToJSON)),
    'history': ((value.history as Array<any>).map(GetPolicyPresetResponseHistoryToJSON)),
  };
}

