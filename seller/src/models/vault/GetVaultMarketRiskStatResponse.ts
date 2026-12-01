import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketRiskStatResponseBeta,
  GetVaultMarketRiskStatResponseBetaFromJSON,
  GetVaultMarketRiskStatResponseBetaFromJSONTyped,
  GetVaultMarketRiskStatResponseBetaToJSON,
} from './GetVaultMarketRiskStatResponseBeta.ts';

export interface GetVaultMarketRiskStatResponse {
  label: string;
  derived: boolean;
  insufficient: boolean;
  reason?: string | null;
  /**
   * Weekly returns behind the numbers.
   */
  n: number;
  source: GetVaultMarketRiskStatResponseSourceEnum;
  annualisedVolBps?: number | null;
  /**
   * Geltner-desmoothed (AR(1)) — labelled as such wherever shown.
   */
  desmoothedVolBps?: number | null;
  desmoothingPhi?: number | null;
  maxDrawdownBps?: number | null;
  beta?: GetVaultMarketRiskStatResponseBeta | null;
  firstWeek?: string | null;
  lastWeek?: string | null;
  methodVersion: number;
  target: string;
  kind: GetVaultMarketRiskStatResponseKindEnum;
}

export enum GetVaultMarketRiskStatResponseSourceEnum {
  AMarks = 'a_marks',
  IndexLevels = 'index_levels'
}/**
*/
export enum GetVaultMarketRiskStatResponseKindEnum {
  Key = 'key',
  Index = 'index'
}

export function GetVaultMarketRiskStatResponseFromJSON(json: any): GetVaultMarketRiskStatResponse {
  return GetVaultMarketRiskStatResponseFromJSONTyped(json, false);
}

export function GetVaultMarketRiskStatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskStatResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'derived': json['derived'],
    'insufficient': json['insufficient'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'n': json['n'],
    'source': json['source'],
    'annualisedVolBps': !exists(json, 'annualisedVolBps') ? undefined : json['annualisedVolBps'],
    'desmoothedVolBps': !exists(json, 'desmoothedVolBps') ? undefined : json['desmoothedVolBps'],
    'desmoothingPhi': !exists(json, 'desmoothingPhi') ? undefined : json['desmoothingPhi'],
    'maxDrawdownBps': !exists(json, 'maxDrawdownBps') ? undefined : json['maxDrawdownBps'],
    'beta': !exists(json, 'beta') ? undefined : GetVaultMarketRiskStatResponseBetaFromJSON(json['beta']),
    'firstWeek': !exists(json, 'firstWeek') ? undefined : json['firstWeek'],
    'lastWeek': !exists(json, 'lastWeek') ? undefined : json['lastWeek'],
    'methodVersion': json['methodVersion'],
    'target': json['target'],
    'kind': json['kind'],
  };
}

export function GetVaultMarketRiskStatResponseToJSON(value?: GetVaultMarketRiskStatResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'derived': value.derived,
    'insufficient': value.insufficient,
    'reason': value.reason,
    'n': value.n,
    'source': value.source,
    'annualisedVolBps': value.annualisedVolBps,
    'desmoothedVolBps': value.desmoothedVolBps,
    'desmoothingPhi': value.desmoothingPhi,
    'maxDrawdownBps': value.maxDrawdownBps,
    'beta': GetVaultMarketRiskStatResponseBetaToJSON(value.beta),
    'firstWeek': value.firstWeek,
    'lastWeek': value.lastWeek,
    'methodVersion': value.methodVersion,
    'target': value.target,
    'kind': value.kind,
  };
}

