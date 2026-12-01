import { exists, mapValues } from '../../runtime.ts';
import {
  GetPolicyPresetResponseApplicationsResolved,
  GetPolicyPresetResponseApplicationsResolvedFromJSON,
  GetPolicyPresetResponseApplicationsResolvedFromJSONTyped,
  GetPolicyPresetResponseApplicationsResolvedToJSON,
} from './GetPolicyPresetResponseApplicationsResolved.ts';
import {
  GetPolicyPresetResponseApplicationsRow,
  GetPolicyPresetResponseApplicationsRowFromJSON,
  GetPolicyPresetResponseApplicationsRowFromJSONTyped,
  GetPolicyPresetResponseApplicationsRowToJSON,
} from './GetPolicyPresetResponseApplicationsRow.ts';
import {
  ListPolicyPresetAccountsItem,
  ListPolicyPresetAccountsItemFromJSON,
  ListPolicyPresetAccountsItemFromJSONTyped,
  ListPolicyPresetAccountsItemToJSON,
} from './ListPolicyPresetAccountsItem.ts';

export interface GetPolicyPresetResponseApplications {
  account: ListPolicyPresetAccountsItem;
  row?: GetPolicyPresetResponseApplicationsRow | null;
  resolved: GetPolicyPresetResponseApplicationsResolved;
  /**
   * This preset is the account's "Default for this marketplace".
   */
  isDefault: boolean;
  /**
   * Another preset is (its id), else null.
   */
  otherDefaultId?: string | null;
  translation: Array<{ [key: string]: any; }>;
}

export function GetPolicyPresetResponseApplicationsFromJSON(json: any): GetPolicyPresetResponseApplications {
  return GetPolicyPresetResponseApplicationsFromJSONTyped(json, false);
}

export function GetPolicyPresetResponseApplicationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPolicyPresetResponseApplications {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'account': ListPolicyPresetAccountsItemFromJSON(json['account']),
    'row': !exists(json, 'row') ? undefined : GetPolicyPresetResponseApplicationsRowFromJSON(json['row']),
    'resolved': GetPolicyPresetResponseApplicationsResolvedFromJSON(json['resolved']),
    'isDefault': json['isDefault'],
    'otherDefaultId': !exists(json, 'otherDefaultId') ? undefined : json['otherDefaultId'],
    'translation': json['translation'],
  };
}

export function GetPolicyPresetResponseApplicationsToJSON(value?: GetPolicyPresetResponseApplications | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'account': ListPolicyPresetAccountsItemToJSON(value.account),
    'row': GetPolicyPresetResponseApplicationsRowToJSON(value.row),
    'resolved': GetPolicyPresetResponseApplicationsResolvedToJSON(value.resolved),
    'isDefault': value.isDefault,
    'otherDefaultId': value.otherDefaultId,
    'translation': value.translation,
  };
}

