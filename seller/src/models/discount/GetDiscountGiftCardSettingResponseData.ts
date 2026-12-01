import { exists, mapValues } from '../../runtime.ts';
export interface GetDiscountGiftCardSettingResponseData {
  /**
   * Off: the site section and storefront block hide, and purchase is refused. Manual issue still works.
   */
  enabled: boolean;
  /**
   * The amounts offered as one-tap choices, ascending.
   */
  presetsCents: Array<number>;
  /**
   * Whether a buyer may type their own amount between min and max.
   */
  allowCustom: boolean;
  minCents: number;
  maxCents: number;
  /**
   * The buy panel's heading.
   */
  headline: string;
}

export function GetDiscountGiftCardSettingResponseDataFromJSON(json: any): GetDiscountGiftCardSettingResponseData {
  return GetDiscountGiftCardSettingResponseDataFromJSONTyped(json, false);
}

export function GetDiscountGiftCardSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountGiftCardSettingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'presetsCents': json['presetsCents'],
    'allowCustom': json['allowCustom'],
    'minCents': json['minCents'],
    'maxCents': json['maxCents'],
    'headline': json['headline'],
  };
}

export function GetDiscountGiftCardSettingResponseDataToJSON(value?: GetDiscountGiftCardSettingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'presetsCents': value.presetsCents,
    'allowCustom': value.allowCustom,
    'minCents': value.minCents,
    'maxCents': value.maxCents,
    'headline': value.headline,
  };
}

