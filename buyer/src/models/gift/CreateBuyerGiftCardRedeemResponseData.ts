import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerGiftCardRedeemResponseData {
  giftCardId: string;
  amountCents: number;
  rail: CreateBuyerGiftCardRedeemResponseDataRailEnum;
  baseUnits?: string | null;
  expiresAt: string;
}

export enum CreateBuyerGiftCardRedeemResponseDataRailEnum {
  Cbx = 'cbx',
  Bucks = 'bucks'
}

export function CreateBuyerGiftCardRedeemResponseDataFromJSON(json: any): CreateBuyerGiftCardRedeemResponseData {
  return CreateBuyerGiftCardRedeemResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerGiftCardRedeemResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerGiftCardRedeemResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'giftCardId': json['giftCardId'],
    'amountCents': json['amountCents'],
    'rail': json['rail'],
    'baseUnits': !exists(json, 'baseUnits') ? undefined : json['baseUnits'],
    'expiresAt': json['expiresAt'],
  };
}

export function CreateBuyerGiftCardRedeemResponseDataToJSON(value?: CreateBuyerGiftCardRedeemResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'giftCardId': value.giftCardId,
    'amountCents': value.amountCents,
    'rail': value.rail,
    'baseUnits': value.baseUnits,
    'expiresAt': value.expiresAt,
  };
}

