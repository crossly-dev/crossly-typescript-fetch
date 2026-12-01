import { exists, mapValues } from '../../runtime.ts';
import {
  GetBookResponseDataCogsDetailSnapshotCoverage,
  GetBookResponseDataCogsDetailSnapshotCoverageFromJSON,
  GetBookResponseDataCogsDetailSnapshotCoverageFromJSONTyped,
  GetBookResponseDataCogsDetailSnapshotCoverageToJSON,
} from './GetBookResponseDataCogsDetailSnapshotCoverage.ts';

export interface GetBookResponseDataCogsDetail {
  beginningInventoryCents?: number | null;
  /**
   * Line 36: items that entered inventory in the window at their cost, plus Inventory purchases expenses.
   */
  purchasesCents: number;
  endingInventoryCents?: number | null;
  derivedCogsCents?: number | null;
  soldCogsCents: number;
  /**
   * Lost / written-off stock at its cost (the "Inventory written off" line 4 cost); 0 with none.
   */
  writeOffCents?: number | null;
  /**
   * How many write-off adjustments make it up.
   */
  writeOffs?: number | null;
  soldWithoutCost: number;
  snapshotCoverage: GetBookResponseDataCogsDetailSnapshotCoverage;
}

export function GetBookResponseDataCogsDetailFromJSON(json: any): GetBookResponseDataCogsDetail {
  return GetBookResponseDataCogsDetailFromJSONTyped(json, false);
}

export function GetBookResponseDataCogsDetailFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataCogsDetail {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'beginningInventoryCents': !exists(json, 'beginningInventoryCents') ? undefined : json['beginningInventoryCents'],
    'purchasesCents': json['purchasesCents'],
    'endingInventoryCents': !exists(json, 'endingInventoryCents') ? undefined : json['endingInventoryCents'],
    'derivedCogsCents': !exists(json, 'derivedCogsCents') ? undefined : json['derivedCogsCents'],
    'soldCogsCents': json['soldCogsCents'],
    'writeOffCents': !exists(json, 'writeOffCents') ? undefined : json['writeOffCents'],
    'writeOffs': !exists(json, 'writeOffs') ? undefined : json['writeOffs'],
    'soldWithoutCost': json['soldWithoutCost'],
    'snapshotCoverage': GetBookResponseDataCogsDetailSnapshotCoverageFromJSON(json['snapshotCoverage']),
  };
}

export function GetBookResponseDataCogsDetailToJSON(value?: GetBookResponseDataCogsDetail | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'beginningInventoryCents': value.beginningInventoryCents,
    'purchasesCents': value.purchasesCents,
    'endingInventoryCents': value.endingInventoryCents,
    'derivedCogsCents': value.derivedCogsCents,
    'soldCogsCents': value.soldCogsCents,
    'writeOffCents': value.writeOffCents,
    'writeOffs': value.writeOffs,
    'soldWithoutCost': value.soldWithoutCost,
    'snapshotCoverage': GetBookResponseDataCogsDetailSnapshotCoverageToJSON(value.snapshotCoverage),
  };
}

