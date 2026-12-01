import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontConsignmentConsignorStatementResponseDataLines {
  date: string;
  kind: GetStorefrontConsignmentConsignorStatementResponseDataLinesKindEnum;
  label: string;
  /**
   * The sale price (sales) or floor price (buyouts); null for payouts.
   */
  grossCents?: number | null;
  /**
   * Signed: + earned by the consignor, − paid to them.
   */
  amountCents: number;
}

export enum GetStorefrontConsignmentConsignorStatementResponseDataLinesKindEnum {
  Sale = 'sale',
  Payout = 'payout',
  Buyout = 'buyout'
}

export function GetStorefrontConsignmentConsignorStatementResponseDataLinesFromJSON(json: any): GetStorefrontConsignmentConsignorStatementResponseDataLines {
  return GetStorefrontConsignmentConsignorStatementResponseDataLinesFromJSONTyped(json, false);
}

export function GetStorefrontConsignmentConsignorStatementResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentConsignorStatementResponseDataLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': json['date'],
    'kind': json['kind'],
    'label': json['label'],
    'grossCents': !exists(json, 'grossCents') ? undefined : json['grossCents'],
    'amountCents': json['amountCents'],
  };
}

export function GetStorefrontConsignmentConsignorStatementResponseDataLinesToJSON(value?: GetStorefrontConsignmentConsignorStatementResponseDataLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'date': value.date,
    'kind': value.kind,
    'label': value.label,
    'grossCents': value.grossCents,
    'amountCents': value.amountCents,
  };
}

