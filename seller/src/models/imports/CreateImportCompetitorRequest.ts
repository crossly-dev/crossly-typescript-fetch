import { exists, mapValues } from '../../runtime.ts';
export interface CreateImportCompetitorRequest {
  /**
   * The export file's text, header row included.
   */
  csv: string;
  /**
   * The tool it came from; omit to read it from the header (400 tool_unknown when the header names none).
   */
  tool?: CreateImportCompetitorRequestToolEnum;
  dryRun?: boolean;
}

export enum CreateImportCompetitorRequestToolEnum {
  Vendoo = 'vendoo',
  ListPerfectly = 'list_perfectly',
  Crosslist = 'crosslist',
  Nifty = 'nifty',
  Primelister = 'primelister'
}

export function CreateImportCompetitorRequestFromJSON(json: any): CreateImportCompetitorRequest {
  return CreateImportCompetitorRequestFromJSONTyped(json, false);
}

export function CreateImportCompetitorRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateImportCompetitorRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'csv': json['csv'],
    'tool': !exists(json, 'tool') ? undefined : json['tool'],
    'dryRun': !exists(json, 'dryRun') ? undefined : json['dryRun'],
  };
}

export function CreateImportCompetitorRequestToJSON(value?: CreateImportCompetitorRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'csv': value.csv,
    'tool': value.tool,
    'dryRun': value.dryRun,
  };
}

