import { exists, mapValues } from '../../runtime.ts';
export interface UpdatePolicyPresetApplicationRequestApplications {
  platform: string;
  /**
   * push = "Use this policy"; marketplace = "Use the marketplace's own setting"; off = pricing not applied.
   */
  mode: UpdatePolicyPresetApplicationRequestApplicationsModeEnum;
  /**
   * Cookie-track account slot; null with no connectionId = every account on the platform.
   */
  accountSlot?: number | null;
  /**
   * API-track account (platform_connections id).
   */
  connectionId?: string | null;
  /**
   * "Default for this marketplace" (listing kinds only).
   */
  isDefault?: boolean;
  /**
   * eBay only, with mode marketplace: the seller's own business policy to use.
   */
  marketplacePolicyId?: string | null;
  marketplacePolicyName?: string | null;
}

export enum UpdatePolicyPresetApplicationRequestApplicationsModeEnum {
  Push = 'push',
  Off = 'off',
  Marketplace = 'marketplace'
}

export function UpdatePolicyPresetApplicationRequestApplicationsFromJSON(json: any): UpdatePolicyPresetApplicationRequestApplications {
  return UpdatePolicyPresetApplicationRequestApplicationsFromJSONTyped(json, false);
}

export function UpdatePolicyPresetApplicationRequestApplicationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePolicyPresetApplicationRequestApplications {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'mode': json['mode'],
    'accountSlot': !exists(json, 'accountSlot') ? undefined : json['accountSlot'],
    'connectionId': !exists(json, 'connectionId') ? undefined : json['connectionId'],
    'isDefault': !exists(json, 'isDefault') ? undefined : json['isDefault'],
    'marketplacePolicyId': !exists(json, 'marketplacePolicyId') ? undefined : json['marketplacePolicyId'],
    'marketplacePolicyName': !exists(json, 'marketplacePolicyName') ? undefined : json['marketplacePolicyName'],
  };
}

export function UpdatePolicyPresetApplicationRequestApplicationsToJSON(value?: UpdatePolicyPresetApplicationRequestApplications | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'mode': value.mode,
    'accountSlot': value.accountSlot,
    'connectionId': value.connectionId,
    'isDefault': value.isDefault,
    'marketplacePolicyId': value.marketplacePolicyId,
    'marketplacePolicyName': value.marketplacePolicyName,
  };
}

