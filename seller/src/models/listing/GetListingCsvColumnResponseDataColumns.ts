import { exists, mapValues } from '../../runtime.ts';
export interface GetListingCsvColumnResponseDataColumns {
  key: string;
  /**
   * The default header ("Title", "eBay price").
   */
  header: string;
  _import: GetListingCsvColumnResponseDataColumnsImportEnum;
  /**
   * Set on a platform column.
   */
  platform?: string | null;
  field?: GetListingCsvColumnResponseDataColumnsFieldEnum;
}

export enum GetListingCsvColumnResponseDataColumnsImportEnum {
  Key = 'key',
  ReadOnly = 'read_only',
  Write = 'write',
  Create = 'create'
}/**
*/
export enum GetListingCsvColumnResponseDataColumnsFieldEnum {
  Status = 'status',
  Price = 'price',
  ListedAt = 'listed_at',
  Url = 'url'
}

export function GetListingCsvColumnResponseDataColumnsFromJSON(json: any): GetListingCsvColumnResponseDataColumns {
  return GetListingCsvColumnResponseDataColumnsFromJSONTyped(json, false);
}

export function GetListingCsvColumnResponseDataColumnsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingCsvColumnResponseDataColumns {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'header': json['header'],
    '_import': json['import'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'field': !exists(json, 'field') ? undefined : json['field'],
  };
}

export function GetListingCsvColumnResponseDataColumnsToJSON(value?: GetListingCsvColumnResponseDataColumns | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'header': value.header,
    'import': value._import,
    'platform': value.platform,
    'field': value.field,
  };
}

