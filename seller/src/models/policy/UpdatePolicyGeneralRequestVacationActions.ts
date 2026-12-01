import { exists, mapValues } from '../../runtime.ts';
export interface UpdatePolicyGeneralRequestVacationActions {
  closeShop?: boolean;
  pauseAutomations?: boolean;
  autoReply?: boolean;
  pushToMarketplaces?: boolean;
}

export function UpdatePolicyGeneralRequestVacationActionsFromJSON(json: any): UpdatePolicyGeneralRequestVacationActions {
  return UpdatePolicyGeneralRequestVacationActionsFromJSONTyped(json, false);
}

export function UpdatePolicyGeneralRequestVacationActionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePolicyGeneralRequestVacationActions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'closeShop': !exists(json, 'closeShop') ? undefined : json['closeShop'],
    'pauseAutomations': !exists(json, 'pauseAutomations') ? undefined : json['pauseAutomations'],
    'autoReply': !exists(json, 'autoReply') ? undefined : json['autoReply'],
    'pushToMarketplaces': !exists(json, 'pushToMarketplaces') ? undefined : json['pushToMarketplaces'],
  };
}

export function UpdatePolicyGeneralRequestVacationActionsToJSON(value?: UpdatePolicyGeneralRequestVacationActions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'closeShop': value.closeShop,
    'pauseAutomations': value.pauseAutomations,
    'autoReply': value.autoReply,
    'pushToMarketplaces': value.pushToMarketplaces,
  };
}

