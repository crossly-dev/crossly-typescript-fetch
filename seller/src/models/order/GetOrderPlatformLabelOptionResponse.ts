import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderPlatformLabelOptionResponseOneOf1Services,
  GetOrderPlatformLabelOptionResponseOneOf1ServicesFromJSON,
  GetOrderPlatformLabelOptionResponseOneOf1ServicesFromJSONTyped,
  GetOrderPlatformLabelOptionResponseOneOf1ServicesToJSON,
} from './GetOrderPlatformLabelOptionResponseOneOf1Services.ts';
import {
  GetOrderPlatformLabelOptionResponseOneOfTiers,
  GetOrderPlatformLabelOptionResponseOneOfTiersFromJSON,
  GetOrderPlatformLabelOptionResponseOneOfTiersFromJSONTyped,
  GetOrderPlatformLabelOptionResponseOneOfTiersToJSON,
} from './GetOrderPlatformLabelOptionResponseOneOfTiers.ts';

export interface GetOrderPlatformLabelOptionResponse {
  tiers?: Array<GetOrderPlatformLabelOptionResponseOneOfTiers>;
  emailConnected?: boolean;
  services?: Array<GetOrderPlatformLabelOptionResponseOneOf1Services>;
  customsRequired?: boolean | null;
}

export function GetOrderPlatformLabelOptionResponseFromJSON(json: any): GetOrderPlatformLabelOptionResponse {
  return GetOrderPlatformLabelOptionResponseFromJSONTyped(json, false);
}

export function GetOrderPlatformLabelOptionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderPlatformLabelOptionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tiers': !exists(json, 'tiers') ? undefined : ((json['tiers'] as Array<any>).map(GetOrderPlatformLabelOptionResponseOneOfTiersFromJSON)),
    'emailConnected': !exists(json, 'emailConnected') ? undefined : json['emailConnected'],
    'services': !exists(json, 'services') ? undefined : ((json['services'] as Array<any>).map(GetOrderPlatformLabelOptionResponseOneOf1ServicesFromJSON)),
    'customsRequired': !exists(json, 'customsRequired') ? undefined : json['customsRequired'],
  };
}

export function GetOrderPlatformLabelOptionResponseToJSON(value?: GetOrderPlatformLabelOptionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tiers': value.tiers === undefined ? undefined : ((value.tiers as Array<any>).map(GetOrderPlatformLabelOptionResponseOneOfTiersToJSON)),
    'emailConnected': value.emailConnected,
    'services': value.services === undefined ? undefined : ((value.services as Array<any>).map(GetOrderPlatformLabelOptionResponseOneOf1ServicesToJSON)),
    'customsRequired': value.customsRequired,
  };
}

