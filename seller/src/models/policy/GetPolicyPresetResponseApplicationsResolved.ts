import { exists, mapValues } from '../../runtime.ts';
/**
 * What happens now (row, else the built-in answer).
 */
export interface GetPolicyPresetResponseApplicationsResolved {
  mode: GetPolicyPresetResponseApplicationsResolvedModeEnum;
  marketplacePolicyId?: string | null;
  marketplacePolicyName?: string | null;
  /**
   * Which rule decided: the preset's own row, the account fallback, or none (the built-in answer).
   */
  source: GetPolicyPresetResponseApplicationsResolvedSourceEnum;
}

export enum GetPolicyPresetResponseApplicationsResolvedModeEnum {
  Push = 'push',
  Off = 'off',
  Marketplace = 'marketplace'
}/**
*/
export enum GetPolicyPresetResponseApplicationsResolvedSourceEnum {
  None = 'none',
  Preset = 'preset',
  Fallback = 'fallback'
}

export function GetPolicyPresetResponseApplicationsResolvedFromJSON(json: any): GetPolicyPresetResponseApplicationsResolved {
  return GetPolicyPresetResponseApplicationsResolvedFromJSONTyped(json, false);
}

export function GetPolicyPresetResponseApplicationsResolvedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPolicyPresetResponseApplicationsResolved {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'marketplacePolicyId': !exists(json, 'marketplacePolicyId') ? undefined : json['marketplacePolicyId'],
    'marketplacePolicyName': !exists(json, 'marketplacePolicyName') ? undefined : json['marketplacePolicyName'],
    'source': json['source'],
  };
}

export function GetPolicyPresetResponseApplicationsResolvedToJSON(value?: GetPolicyPresetResponseApplicationsResolved | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'marketplacePolicyId': value.marketplacePolicyId,
    'marketplacePolicyName': value.marketplacePolicyName,
    'source': value.source,
  };
}

