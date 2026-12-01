import { exists, mapValues } from '../../runtime.ts';
export interface GetTaxScheduleCResponsePartII {
  line: string;
  label: string;
  amount: number;
  /**
   * What makes up the line (e.g. "Marketplace fees", "Postage and shipping labels").
   */
  parts: Array<{ [key: string]: any; }>;
}

export function GetTaxScheduleCResponsePartIIFromJSON(json: any): GetTaxScheduleCResponsePartII {
  return GetTaxScheduleCResponsePartIIFromJSONTyped(json, false);
}

export function GetTaxScheduleCResponsePartIIFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxScheduleCResponsePartII {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'line': json['line'],
    'label': json['label'],
    'amount': json['amount'],
    'parts': json['parts'],
  };
}

export function GetTaxScheduleCResponsePartIIToJSON(value?: GetTaxScheduleCResponsePartII | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'line': value.line,
    'label': value.label,
    'amount': value.amount,
    'parts': value.parts,
  };
}

