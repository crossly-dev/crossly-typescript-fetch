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

export interface UpdatePolicyPresetApplicationResponse {
  preset: ListPolicyPresetsItem;
  kind: UpdatePolicyPresetApplicationResponseKindEnum;
  listingCount: number;
  applications: Array<GetPolicyPresetResponseApplications>;
  history: Array<GetPolicyPresetResponseHistory>;
}

export enum UpdatePolicyPresetApplicationResponseKindEnum {
  Shipping = 'shipping',
  Pricing = 'pricing',
  Return = 'return',
  Payment = 'payment'
}

export function UpdatePolicyPresetApplicationResponseFromJSON(json: any): UpdatePolicyPresetApplicationResponse {
  return UpdatePolicyPresetApplicationResponseFromJSONTyped(json, false);
}

export function UpdatePolicyPresetApplicationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePolicyPresetApplicationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'preset': ListPolicyPresetsItemFromJSON(json['preset']),
    'kind': json['kind'],
    'listingCount': json['listingCount'],
    'applications': ((json['applications'] as Array<any>).map(GetPolicyPresetResponseApplicationsFromJSON)),
    'history': ((json['history'] as Array<any>).map(GetPolicyPresetResponseHistoryFromJSON)),
  };
}

export function UpdatePolicyPresetApplicationResponseToJSON(value?: UpdatePolicyPresetApplicationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'preset': ListPolicyPresetsItemToJSON(value.preset),
    'kind': value.kind,
    'listingCount': value.listingCount,
    'applications': ((value.applications as Array<any>).map(GetPolicyPresetResponseApplicationsToJSON)),
    'history': ((value.history as Array<any>).map(GetPolicyPresetResponseHistoryToJSON)),
  };
}

