import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketPositionCloseResponseRows,
  CreateVaultMarketPositionCloseResponseRowsFromJSON,
  CreateVaultMarketPositionCloseResponseRowsFromJSONTyped,
  CreateVaultMarketPositionCloseResponseRowsToJSON,
} from './CreateVaultMarketPositionCloseResponseRows.ts';

export interface CreateVaultMarketPositionCloseResponse {
  positionId: string;
  /**
   * The row's own order (null when only cut rows close, or the row waits on the custodian).
   */
  bidId?: string | null;
  askId?: string | null;
  matched: boolean;
  /**
   * Units being closed.
   */
  units: number;
  /**
   * One-unit rows cut off to close (multi-unit positions only): each waits on the custodian's split, then places ('refused': the custodian refused the split and the unit went back into the position).
   */
  rows: Array<CreateVaultMarketPositionCloseResponseRows>;
}

export function CreateVaultMarketPositionCloseResponseFromJSON(json: any): CreateVaultMarketPositionCloseResponse {
  return CreateVaultMarketPositionCloseResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPositionCloseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPositionCloseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'positionId': json['positionId'],
    'bidId': !exists(json, 'bidId') ? undefined : json['bidId'],
    'askId': !exists(json, 'askId') ? undefined : json['askId'],
    'matched': json['matched'],
    'units': json['units'],
    'rows': ((json['rows'] as Array<any>).map(CreateVaultMarketPositionCloseResponseRowsFromJSON)),
  };
}

export function CreateVaultMarketPositionCloseResponseToJSON(value?: CreateVaultMarketPositionCloseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'positionId': value.positionId,
    'bidId': value.bidId,
    'askId': value.askId,
    'matched': value.matched,
    'units': value.units,
    'rows': ((value.rows as Array<any>).map(CreateVaultMarketPositionCloseResponseRowsToJSON)),
  };
}

