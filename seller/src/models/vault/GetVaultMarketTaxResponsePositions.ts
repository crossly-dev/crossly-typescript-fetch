import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTaxResponsePositions {
  id: string;
  kind: string;
  status: string;
  title?: string | null;
  bookKey: string;
  openedAt?: string | null;
  closedAt?: string | null;
  entryCents?: number | null;
  exitCents?: number | null;
  realizedPnlCents: number;
  term?: GetVaultMarketTaxResponsePositionsTermEnum;
}

export enum GetVaultMarketTaxResponsePositionsTermEnum {
  Short = 'short',
  Long = 'long'
}

export function GetVaultMarketTaxResponsePositionsFromJSON(json: any): GetVaultMarketTaxResponsePositions {
  return GetVaultMarketTaxResponsePositionsFromJSONTyped(json, false);
}

export function GetVaultMarketTaxResponsePositionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponsePositions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'status': json['status'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'bookKey': json['bookKey'],
    'openedAt': !exists(json, 'openedAt') ? undefined : json['openedAt'],
    'closedAt': !exists(json, 'closedAt') ? undefined : json['closedAt'],
    'entryCents': !exists(json, 'entryCents') ? undefined : json['entryCents'],
    'exitCents': !exists(json, 'exitCents') ? undefined : json['exitCents'],
    'realizedPnlCents': json['realizedPnlCents'],
    'term': !exists(json, 'term') ? undefined : json['term'],
  };
}

export function GetVaultMarketTaxResponsePositionsToJSON(value?: GetVaultMarketTaxResponsePositions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'status': value.status,
    'title': value.title,
    'bookKey': value.bookKey,
    'openedAt': value.openedAt,
    'closedAt': value.closedAt,
    'entryCents': value.entryCents,
    'exitCents': value.exitCents,
    'realizedPnlCents': value.realizedPnlCents,
    'term': value.term,
  };
}

