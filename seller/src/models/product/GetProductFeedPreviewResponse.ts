import { exists, mapValues } from '../../runtime.ts';
import {
  GetProductFeedPreviewResponseRows,
  GetProductFeedPreviewResponseRowsFromJSON,
  GetProductFeedPreviewResponseRowsFromJSONTyped,
  GetProductFeedPreviewResponseRowsToJSON,
} from './GetProductFeedPreviewResponseRows.ts';

export interface GetProductFeedPreviewResponse {
  format: GetProductFeedPreviewResponseFormatEnum;
  columns: Array<string>;
  rows: Array<GetProductFeedPreviewResponseRows>;
  /**
   * The included rows exactly as the channel receives them, in `format`.
   */
  raw: string;
  nextCursor?: string | null;
}

export enum GetProductFeedPreviewResponseFormatEnum {
  Json = 'json',
  Csv = 'csv',
  Xml = 'xml',
  Tsv = 'tsv',
  Atom = 'atom'
}

export function GetProductFeedPreviewResponseFromJSON(json: any): GetProductFeedPreviewResponse {
  return GetProductFeedPreviewResponseFromJSONTyped(json, false);
}

export function GetProductFeedPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedPreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'format': json['format'],
    'columns': json['columns'],
    'rows': ((json['rows'] as Array<any>).map(GetProductFeedPreviewResponseRowsFromJSON)),
    'raw': json['raw'],
    'nextCursor': !exists(json, 'nextCursor') ? undefined : json['nextCursor'],
  };
}

export function GetProductFeedPreviewResponseToJSON(value?: GetProductFeedPreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'format': value.format,
    'columns': value.columns,
    'rows': ((value.rows as Array<any>).map(GetProductFeedPreviewResponseRowsToJSON)),
    'raw': value.raw,
    'nextCursor': value.nextCursor,
  };
}

