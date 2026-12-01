import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontTradeSiteStarterRequest {
  starterId: CreateStorefrontTradeSiteStarterRequestStarterIdEnum;
}

export enum CreateStorefrontTradeSiteStarterRequestStarterIdEnum {
  Classic = 'trade_classic',
  LineSheet = 'trade_line_sheet',
  BrandHouse = 'trade_brand_house',
  ApplyFirst = 'trade_apply_first'
}

export function CreateStorefrontTradeSiteStarterRequestFromJSON(json: any): CreateStorefrontTradeSiteStarterRequest {
  return CreateStorefrontTradeSiteStarterRequestFromJSONTyped(json, false);
}

export function CreateStorefrontTradeSiteStarterRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontTradeSiteStarterRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'starterId': json['starterId'],
  };
}

export function CreateStorefrontTradeSiteStarterRequestToJSON(value?: CreateStorefrontTradeSiteStarterRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'starterId': value.starterId,
  };
}

