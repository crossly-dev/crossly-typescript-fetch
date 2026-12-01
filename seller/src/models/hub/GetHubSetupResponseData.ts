import { exists, mapValues } from '../../runtime.ts';
import {
  GetHubSetupResponseDataSteps,
  GetHubSetupResponseDataStepsFromJSON,
  GetHubSetupResponseDataStepsFromJSONTyped,
  GetHubSetupResponseDataStepsToJSON,
} from './GetHubSetupResponseDataSteps.ts';

export interface GetHubSetupResponseData {
  section: GetHubSetupResponseDataSectionEnum;
  steps: Array<GetHubSetupResponseDataSteps>;
  /**
   * Every step is done: the Overview shows only its page cards.
   */
  complete: boolean;
}

export enum GetHubSetupResponseDataSectionEnum {
  Vault = 'vault',
  Rentals = 'rentals',
  Storefront = 'storefront',
  Live = 'live',
  Wholesale = 'wholesale',
  Ads = 'ads',
  Funding = 'funding',
  World = 'world',
  Discounts = 'discounts',
  Branding = 'branding',
  Drops = 'drops',
  Events = 'events',
  Market = 'market',
  Payouts = 'payouts'
}

export function GetHubSetupResponseDataFromJSON(json: any): GetHubSetupResponseData {
  return GetHubSetupResponseDataFromJSONTyped(json, false);
}

export function GetHubSetupResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubSetupResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'section': json['section'],
    'steps': ((json['steps'] as Array<any>).map(GetHubSetupResponseDataStepsFromJSON)),
    'complete': json['complete'],
  };
}

export function GetHubSetupResponseDataToJSON(value?: GetHubSetupResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'section': value.section,
    'steps': ((value.steps as Array<any>).map(GetHubSetupResponseDataStepsToJSON)),
    'complete': value.complete,
  };
}

