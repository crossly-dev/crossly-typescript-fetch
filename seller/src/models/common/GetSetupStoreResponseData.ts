import { exists, mapValues } from '../../runtime.ts';
import {
  GetSetupStoreResponseDataSteps,
  GetSetupStoreResponseDataStepsFromJSON,
  GetSetupStoreResponseDataStepsFromJSONTyped,
  GetSetupStoreResponseDataStepsToJSON,
} from './GetSetupStoreResponseDataSteps.ts';

export interface GetSetupStoreResponseData {
  /**
   * The store the checklist describes; null for an account with no store yet.
   */
  storefrontId?: string | null;
  steps: Array<GetSetupStoreResponseDataSteps>;
  /**
   * Required steps done or dismissed, of `requiredTotal`: the "3 of 6 done" line.
   */
  requiredDone: number;
  requiredTotal: number;
  /**
   * Every required step is done or dismissed: the block is not drawn.
   */
  complete: boolean;
}

export function GetSetupStoreResponseDataFromJSON(json: any): GetSetupStoreResponseData {
  return GetSetupStoreResponseDataFromJSONTyped(json, false);
}

export function GetSetupStoreResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSetupStoreResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'steps': ((json['steps'] as Array<any>).map(GetSetupStoreResponseDataStepsFromJSON)),
    'requiredDone': json['requiredDone'],
    'requiredTotal': json['requiredTotal'],
    'complete': json['complete'],
  };
}

export function GetSetupStoreResponseDataToJSON(value?: GetSetupStoreResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'steps': ((value.steps as Array<any>).map(GetSetupStoreResponseDataStepsToJSON)),
    'requiredDone': value.requiredDone,
    'requiredTotal': value.requiredTotal,
    'complete': value.complete,
  };
}

