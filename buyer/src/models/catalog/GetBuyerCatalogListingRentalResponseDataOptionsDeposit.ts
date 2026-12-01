import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingRentalResponseDataOptionsDeposit {
  kind: GetBuyerCatalogListingRentalResponseDataOptionsDepositKindEnum;
  amountCents: number;
  percentBps: number;
}

export enum GetBuyerCatalogListingRentalResponseDataOptionsDepositKindEnum {
  Amount = 'amount',
  Percent = 'percent'
}

export function GetBuyerCatalogListingRentalResponseDataOptionsDepositFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataOptionsDeposit {
  return GetBuyerCatalogListingRentalResponseDataOptionsDepositFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingRentalResponseDataOptionsDepositFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataOptionsDeposit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'amountCents': json['amountCents'],
    'percentBps': json['percentBps'],
  };
}

export function GetBuyerCatalogListingRentalResponseDataOptionsDepositToJSON(value?: GetBuyerCatalogListingRentalResponseDataOptionsDeposit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'amountCents': value.amountCents,
    'percentBps': value.percentBps,
  };
}

