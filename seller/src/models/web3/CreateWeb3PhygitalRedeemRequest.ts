import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3PhygitalRedeemRequestShipTo,
  CreateWeb3PhygitalRedeemRequestShipToFromJSON,
  CreateWeb3PhygitalRedeemRequestShipToFromJSONTyped,
  CreateWeb3PhygitalRedeemRequestShipToToJSON,
} from './CreateWeb3PhygitalRedeemRequestShipTo.ts';

export interface CreateWeb3PhygitalRedeemRequest {
  shipTo: CreateWeb3PhygitalRedeemRequestShipTo;
}

export function CreateWeb3PhygitalRedeemRequestFromJSON(json: any): CreateWeb3PhygitalRedeemRequest {
  return CreateWeb3PhygitalRedeemRequestFromJSONTyped(json, false);
}

export function CreateWeb3PhygitalRedeemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3PhygitalRedeemRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shipTo': CreateWeb3PhygitalRedeemRequestShipToFromJSON(json['shipTo']),
  };
}

export function CreateWeb3PhygitalRedeemRequestToJSON(value?: CreateWeb3PhygitalRedeemRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shipTo': CreateWeb3PhygitalRedeemRequestShipToToJSON(value.shipTo),
  };
}

