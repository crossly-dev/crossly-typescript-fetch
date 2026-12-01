import { exists, mapValues } from '../../runtime.ts';
import {
  InCentsOutCents,
  InCentsOutCentsFromJSON,
  InCentsOutCentsFromJSONTyped,
  InCentsOutCentsToJSON,
} from '../common/InCentsOutCents.ts';

export interface GetWorldManageLedgerResponseDataByKind {
  shift: InCentsOutCents;
  rent: InCentsOutCents;
  stall: InCentsOutCents;
  plotPurchase: InCentsOutCents;
  maintenance: InCentsOutCents;
  deedSale: InCentsOutCents;
  staffWage: InCentsOutCents;
}

export function GetWorldManageLedgerResponseDataByKindFromJSON(json: any): GetWorldManageLedgerResponseDataByKind {
  return GetWorldManageLedgerResponseDataByKindFromJSONTyped(json, false);
}

export function GetWorldManageLedgerResponseDataByKindFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageLedgerResponseDataByKind {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shift': InCentsOutCentsFromJSON(json['shift']),
    'rent': InCentsOutCentsFromJSON(json['rent']),
    'stall': InCentsOutCentsFromJSON(json['stall']),
    'plotPurchase': InCentsOutCentsFromJSON(json['plot_purchase']),
    'maintenance': InCentsOutCentsFromJSON(json['maintenance']),
    'deedSale': InCentsOutCentsFromJSON(json['deed_sale']),
    'staffWage': InCentsOutCentsFromJSON(json['staff_wage']),
  };
}

export function GetWorldManageLedgerResponseDataByKindToJSON(value?: GetWorldManageLedgerResponseDataByKind | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shift': InCentsOutCentsToJSON(value.shift),
    'rent': InCentsOutCentsToJSON(value.rent),
    'stall': InCentsOutCentsToJSON(value.stall),
    'plot_purchase': InCentsOutCentsToJSON(value.plotPurchase),
    'maintenance': InCentsOutCentsToJSON(value.maintenance),
    'deed_sale': InCentsOutCentsToJSON(value.deedSale),
    'staff_wage': InCentsOutCentsToJSON(value.staffWage),
  };
}

