import { exists, mapValues } from '../../runtime.ts';
export interface CreateBrandingDropPublishResponseDataConfigFormat {
  kind: CreateBrandingDropPublishResponseDataConfigFormatKindEnum;
  raffle?: { [key: string]: any; } | null;
  auction?: { [key: string]: any; } | null;
  dutch?: { [key: string]: any; } | null;
  waves?: Array<{ [key: string]: any; }> | null;
  preorder?: { [key: string]: any; } | null;
  /**
   * limited_stock / first_come: the units on offer (≤ the listings' stock, checked server-side).
   */
  units?: number | null;
}

export enum CreateBrandingDropPublishResponseDataConfigFormatKindEnum {
  Timed = 'timed',
  Auction = 'auction',
  Waitlist = 'waitlist',
  LimitedStock = 'limited_stock',
  LimitedTime = 'limited_time',
  FirstCome = 'first_come',
  Raffle = 'raffle',
  Preorder = 'preorder',
  Dutch = 'dutch',
  Waves = 'waves'
}

export function CreateBrandingDropPublishResponseDataConfigFormatFromJSON(json: any): CreateBrandingDropPublishResponseDataConfigFormat {
  return CreateBrandingDropPublishResponseDataConfigFormatFromJSONTyped(json, false);
}

export function CreateBrandingDropPublishResponseDataConfigFormatFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseDataConfigFormat {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'raffle': !exists(json, 'raffle') ? undefined : json['raffle'],
    'auction': !exists(json, 'auction') ? undefined : json['auction'],
    'dutch': !exists(json, 'dutch') ? undefined : json['dutch'],
    'waves': !exists(json, 'waves') ? undefined : json['waves'],
    'preorder': !exists(json, 'preorder') ? undefined : json['preorder'],
    'units': !exists(json, 'units') ? undefined : json['units'],
  };
}

export function CreateBrandingDropPublishResponseDataConfigFormatToJSON(value?: CreateBrandingDropPublishResponseDataConfigFormat | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'raffle': value.raffle,
    'auction': value.auction,
    'dutch': value.dutch,
    'waves': value.waves,
    'preorder': value.preorder,
    'units': value.units,
  };
}

