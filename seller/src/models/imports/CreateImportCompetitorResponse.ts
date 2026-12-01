import { exists, mapValues } from '../../runtime.ts';
import {
  CreateImportCompetitorResponseCapacity,
  CreateImportCompetitorResponseCapacityFromJSON,
  CreateImportCompetitorResponseCapacityFromJSONTyped,
  CreateImportCompetitorResponseCapacityToJSON,
} from './CreateImportCompetitorResponseCapacity.ts';
import {
  CreateImportCompetitorResponseColumns,
  CreateImportCompetitorResponseColumnsFromJSON,
  CreateImportCompetitorResponseColumnsFromJSONTyped,
  CreateImportCompetitorResponseColumnsToJSON,
} from './CreateImportCompetitorResponseColumns.ts';
import {
  CreateImportCompetitorResponseCounts,
  CreateImportCompetitorResponseCountsFromJSON,
  CreateImportCompetitorResponseCountsFromJSONTyped,
  CreateImportCompetitorResponseCountsToJSON,
} from './CreateImportCompetitorResponseCounts.ts';
import {
  CreateImportCompetitorResponseRows,
  CreateImportCompetitorResponseRowsFromJSON,
  CreateImportCompetitorResponseRowsFromJSONTyped,
  CreateImportCompetitorResponseRowsToJSON,
} from './CreateImportCompetitorResponseRows.ts';

export interface CreateImportCompetitorResponse {
  tool: CreateImportCompetitorResponseToolEnum;
  toolName: string;
  /**
   * True when the tool was read from the header rather than given.
   */
  detected: boolean;
  dryRun: boolean;
  totalRows: number;
  /**
   * Rows past `maxRows`, not read: split the file and import the rest.
   */
  rowsNotRead: number;
  counts: CreateImportCompetitorResponseCounts;
  /**
   * Marketplace links registered as "already listed there" (0 on a dry run).
   */
  linksRegistered: number;
  listingsCreated: number;
  capacity: CreateImportCompetitorResponseCapacity;
  columns: CreateImportCompetitorResponseColumns;
  rows: Array<CreateImportCompetitorResponseRows>;
  maxRows: number;
}

export enum CreateImportCompetitorResponseToolEnum {
  Vendoo = 'vendoo',
  ListPerfectly = 'list_perfectly',
  Crosslist = 'crosslist',
  Nifty = 'nifty',
  Primelister = 'primelister'
}

export function CreateImportCompetitorResponseFromJSON(json: any): CreateImportCompetitorResponse {
  return CreateImportCompetitorResponseFromJSONTyped(json, false);
}

export function CreateImportCompetitorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateImportCompetitorResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tool': json['tool'],
    'toolName': json['toolName'],
    'detected': json['detected'],
    'dryRun': json['dryRun'],
    'totalRows': json['totalRows'],
    'rowsNotRead': json['rowsNotRead'],
    'counts': CreateImportCompetitorResponseCountsFromJSON(json['counts']),
    'linksRegistered': json['linksRegistered'],
    'listingsCreated': json['listingsCreated'],
    'capacity': CreateImportCompetitorResponseCapacityFromJSON(json['capacity']),
    'columns': CreateImportCompetitorResponseColumnsFromJSON(json['columns']),
    'rows': ((json['rows'] as Array<any>).map(CreateImportCompetitorResponseRowsFromJSON)),
    'maxRows': json['maxRows'],
  };
}

export function CreateImportCompetitorResponseToJSON(value?: CreateImportCompetitorResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tool': value.tool,
    'toolName': value.toolName,
    'detected': value.detected,
    'dryRun': value.dryRun,
    'totalRows': value.totalRows,
    'rowsNotRead': value.rowsNotRead,
    'counts': CreateImportCompetitorResponseCountsToJSON(value.counts),
    'linksRegistered': value.linksRegistered,
    'listingsCreated': value.listingsCreated,
    'capacity': CreateImportCompetitorResponseCapacityToJSON(value.capacity),
    'columns': CreateImportCompetitorResponseColumnsToJSON(value.columns),
    'rows': ((value.rows as Array<any>).map(CreateImportCompetitorResponseRowsToJSON)),
    'maxRows': value.maxRows,
  };
}

