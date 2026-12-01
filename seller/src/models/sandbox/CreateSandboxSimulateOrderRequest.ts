import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSandboxSimulateOrderRequestBuyer,
  CreateSandboxSimulateOrderRequestBuyerFromJSON,
  CreateSandboxSimulateOrderRequestBuyerFromJSONTyped,
  CreateSandboxSimulateOrderRequestBuyerToJSON,
} from './CreateSandboxSimulateOrderRequestBuyer.ts';
import {
  CreateSandboxSimulateOrderRequestLines,
  CreateSandboxSimulateOrderRequestLinesFromJSON,
  CreateSandboxSimulateOrderRequestLinesFromJSONTyped,
  CreateSandboxSimulateOrderRequestLinesToJSON,
} from './CreateSandboxSimulateOrderRequestLines.ts';

export interface CreateSandboxSimulateOrderRequest {
  lines: Array<CreateSandboxSimulateOrderRequestLines>;
  platform?: string;
  address?: CreateSandboxSimulateOrderRequestAddressEnum;
  buyer?: CreateSandboxSimulateOrderRequestBuyer;
  shippingCharged?: number;
}

export enum CreateSandboxSimulateOrderRequestAddressEnum {
  Inline = 'inline',
  Delayed = 'delayed'
}

export function CreateSandboxSimulateOrderRequestFromJSON(json: any): CreateSandboxSimulateOrderRequest {
  return CreateSandboxSimulateOrderRequestFromJSONTyped(json, false);
}

export function CreateSandboxSimulateOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lines': ((json['lines'] as Array<any>).map(CreateSandboxSimulateOrderRequestLinesFromJSON)),
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'address': !exists(json, 'address') ? undefined : json['address'],
    'buyer': !exists(json, 'buyer') ? undefined : CreateSandboxSimulateOrderRequestBuyerFromJSON(json['buyer']),
    'shippingCharged': !exists(json, 'shippingCharged') ? undefined : json['shippingCharged'],
  };
}

export function CreateSandboxSimulateOrderRequestToJSON(value?: CreateSandboxSimulateOrderRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lines': ((value.lines as Array<any>).map(CreateSandboxSimulateOrderRequestLinesToJSON)),
    'platform': value.platform,
    'address': value.address,
    'buyer': CreateSandboxSimulateOrderRequestBuyerToJSON(value.buyer),
    'shippingCharged': value.shippingCharged,
  };
}

