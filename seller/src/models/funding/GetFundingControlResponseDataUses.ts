import { exists, mapValues } from '../../runtime.ts';
export interface GetFundingControlResponseDataUses {
  id: GetFundingControlResponseDataUsesIdEnum;
  label: string;
  /**
   * One line for the form and the "Where it can be spent" card.
   */
  description: string;
  channel: GetFundingControlResponseDataUsesChannelEnum;
  /**
   * Crossly is the counterparty (the grant is spent to the operator).
   */
  operatorCounterparty: boolean;
  /**
   * Inventory (the underwritten use) or working capital.
   */
  kind: GetFundingControlResponseDataUsesKindEnum;
}

export enum GetFundingControlResponseDataUsesIdEnum {
  Ads = 'ads',
  WholesaleOnCrossly = 'wholesale_on_crossly',
  VerifiedWholesaler = 'verified_wholesaler',
  ShippingLabels = 'shipping_labels',
  CrosslyFees = 'crossly_fees',
  VaultFees = 'vault_fees'
}/**
*/
export enum GetFundingControlResponseDataUsesChannelEnum {
  WholesaleLot = 'wholesale_lot',
  PlatformServices = 'platform_services'
}/**
*/
export enum GetFundingControlResponseDataUsesKindEnum {
  Inventory = 'inventory',
  WorkingCapital = 'working_capital'
}

export function GetFundingControlResponseDataUsesFromJSON(json: any): GetFundingControlResponseDataUses {
  return GetFundingControlResponseDataUsesFromJSONTyped(json, false);
}

export function GetFundingControlResponseDataUsesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingControlResponseDataUses {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'description': json['description'],
    'channel': json['channel'],
    'operatorCounterparty': json['operatorCounterparty'],
    'kind': json['kind'],
  };
}

export function GetFundingControlResponseDataUsesToJSON(value?: GetFundingControlResponseDataUses | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'description': value.description,
    'channel': value.channel,
    'operatorCounterparty': value.operatorCounterparty,
    'kind': value.kind,
  };
}

