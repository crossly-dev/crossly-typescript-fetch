import { exists, mapValues } from '../../runtime.ts';
export interface CreateRestockOrderReceiveResponseDataReceipt {
  id: string;
  units: number;
  landedCents: number;
  note?: string | null;
  lines: Array<{ [key: string]: any; }>;
  createdAt: string;
}

export function CreateRestockOrderReceiveResponseDataReceiptFromJSON(json: any): CreateRestockOrderReceiveResponseDataReceipt {
  return CreateRestockOrderReceiveResponseDataReceiptFromJSONTyped(json, false);
}

export function CreateRestockOrderReceiveResponseDataReceiptFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderReceiveResponseDataReceipt {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'units': json['units'],
    'landedCents': json['landedCents'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'lines': json['lines'],
    'createdAt': json['createdAt'],
  };
}

export function CreateRestockOrderReceiveResponseDataReceiptToJSON(value?: CreateRestockOrderReceiveResponseDataReceipt | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'units': value.units,
    'landedCents': value.landedCents,
    'note': value.note,
    'lines': value.lines,
    'createdAt': value.createdAt,
  };
}

