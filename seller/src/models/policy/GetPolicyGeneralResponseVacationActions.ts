import { exists, mapValues } from '../../runtime.ts';
export interface GetPolicyGeneralResponseVacationActions {
  /**
   * Close the Crossly shop: checkout refuses new orders and the store shows the message.
   */
  closeShop: boolean;
  /**
   * Pause scheduled automations while away.
   */
  pauseAutomations: boolean;
  /**
   * Reply to new buyer messages with the vacation message.
   */
  autoReply: boolean;
  /**
   * Turn on each marketplace's own vacation / away mode.
   */
  pushToMarketplaces: boolean;
}

export function GetPolicyGeneralResponseVacationActionsFromJSON(json: any): GetPolicyGeneralResponseVacationActions {
  return GetPolicyGeneralResponseVacationActionsFromJSONTyped(json, false);
}

export function GetPolicyGeneralResponseVacationActionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPolicyGeneralResponseVacationActions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'closeShop': json['closeShop'],
    'pauseAutomations': json['pauseAutomations'],
    'autoReply': json['autoReply'],
    'pushToMarketplaces': json['pushToMarketplaces'],
  };
}

export function GetPolicyGeneralResponseVacationActionsToJSON(value?: GetPolicyGeneralResponseVacationActions | null): any {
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

