import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOrderHandlingResponseSections,
  GetVaultMarketOrderHandlingResponseSectionsFromJSON,
  GetVaultMarketOrderHandlingResponseSectionsFromJSONTyped,
  GetVaultMarketOrderHandlingResponseSectionsToJSON,
} from './GetVaultMarketOrderHandlingResponseSections.ts';
import {
  GetVaultMarketReportResponsePrintableQr,
  GetVaultMarketReportResponsePrintableQrFromJSON,
  GetVaultMarketReportResponsePrintableQrFromJSONTyped,
  GetVaultMarketReportResponsePrintableQrToJSON,
} from './GetVaultMarketReportResponsePrintableQr.ts';
import {
  GetVaultMarketReportResponsePrintableTable,
  GetVaultMarketReportResponsePrintableTableFromJSON,
  GetVaultMarketReportResponsePrintableTableFromJSONTyped,
  GetVaultMarketReportResponsePrintableTableToJSON,
} from './GetVaultMarketReportResponsePrintableTable.ts';

export interface GetVaultMarketReportResponsePrintable {
  title: string;
  /**
   * Small grey lines under the title (order id, date, seller…).
   */
  meta: Array<string>;
  /**
   * Labelled blocks: "Shipped to" + its lines.
   */
  sections: Array<GetVaultMarketOrderHandlingResponseSections>;
  /**
   * Closing paragraphs, small and grey.
   */
  notes: Array<string>;
  paper: GetVaultMarketReportResponsePrintablePaperEnum;
  table?: GetVaultMarketReportResponsePrintableTable | null;
  qr?: GetVaultMarketReportResponsePrintableQr | null;
}

export enum GetVaultMarketReportResponsePrintablePaperEnum {
  Letter = 'letter',
  A4 = 'a4'
}

export function GetVaultMarketReportResponsePrintableFromJSON(json: any): GetVaultMarketReportResponsePrintable {
  return GetVaultMarketReportResponsePrintableFromJSONTyped(json, false);
}

export function GetVaultMarketReportResponsePrintableFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketReportResponsePrintable {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'meta': json['meta'],
    'sections': ((json['sections'] as Array<any>).map(GetVaultMarketOrderHandlingResponseSectionsFromJSON)),
    'notes': json['notes'],
    'paper': json['paper'],
    'table': !exists(json, 'table') ? undefined : GetVaultMarketReportResponsePrintableTableFromJSON(json['table']),
    'qr': !exists(json, 'qr') ? undefined : GetVaultMarketReportResponsePrintableQrFromJSON(json['qr']),
  };
}

export function GetVaultMarketReportResponsePrintableToJSON(value?: GetVaultMarketReportResponsePrintable | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'meta': value.meta,
    'sections': ((value.sections as Array<any>).map(GetVaultMarketOrderHandlingResponseSectionsToJSON)),
    'notes': value.notes,
    'paper': value.paper,
    'table': GetVaultMarketReportResponsePrintableTableToJSON(value.table),
    'qr': GetVaultMarketReportResponsePrintableQrToJSON(value.qr),
  };
}

