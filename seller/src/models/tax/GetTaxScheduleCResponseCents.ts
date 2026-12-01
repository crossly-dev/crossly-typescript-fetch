import { exists, mapValues } from '../../runtime.ts';
/**
 * The same figures in integer cents.
 */
export interface GetTaxScheduleCResponseCents {
  line1: number;
  line2: number;
  line3: number;
  line4: number;
  line5: number;
  line6: number;
  /**
   * Line 5 + line 6.
   */
  line7: number;
  line28: number;
  line31: number;
}

export function GetTaxScheduleCResponseCentsFromJSON(json: any): GetTaxScheduleCResponseCents {
  return GetTaxScheduleCResponseCentsFromJSONTyped(json, false);
}

export function GetTaxScheduleCResponseCentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxScheduleCResponseCents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'line1': json['line1'],
    'line2': json['line2'],
    'line3': json['line3'],
    'line4': json['line4'],
    'line5': json['line5'],
    'line6': json['line6'],
    'line7': json['line7'],
    'line28': json['line28'],
    'line31': json['line31'],
  };
}

export function GetTaxScheduleCResponseCentsToJSON(value?: GetTaxScheduleCResponseCents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'line1': value.line1,
    'line2': value.line2,
    'line3': value.line3,
    'line4': value.line4,
    'line5': value.line5,
    'line6': value.line6,
    'line7': value.line7,
    'line28': value.line28,
    'line31': value.line31,
  };
}

