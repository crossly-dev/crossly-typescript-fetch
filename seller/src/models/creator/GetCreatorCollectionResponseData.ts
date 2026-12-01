import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorCollectionResponseDataActions,
  GetCreatorCollectionResponseDataActionsFromJSON,
  GetCreatorCollectionResponseDataActionsFromJSONTyped,
  GetCreatorCollectionResponseDataActionsToJSON,
} from './GetCreatorCollectionResponseDataActions.ts';
import {
  GetCreatorCollectionResponseDataCardSet,
  GetCreatorCollectionResponseDataCardSetFromJSON,
  GetCreatorCollectionResponseDataCardSetFromJSONTyped,
  GetCreatorCollectionResponseDataCardSetToJSON,
} from './GetCreatorCollectionResponseDataCardSet.ts';
import {
  GetCreatorCollectionResponseDataCreations,
  GetCreatorCollectionResponseDataCreationsFromJSON,
  GetCreatorCollectionResponseDataCreationsFromJSONTyped,
  GetCreatorCollectionResponseDataCreationsToJSON,
} from './GetCreatorCollectionResponseDataCreations.ts';
import {
  GetCreatorCollectionResponseDataDashboard,
  GetCreatorCollectionResponseDataDashboardFromJSON,
  GetCreatorCollectionResponseDataDashboardFromJSONTyped,
  GetCreatorCollectionResponseDataDashboardToJSON,
} from './GetCreatorCollectionResponseDataDashboard.ts';
import {
  GetCreatorCollectionResponseDataHolderPerks,
  GetCreatorCollectionResponseDataHolderPerksFromJSON,
  GetCreatorCollectionResponseDataHolderPerksFromJSONTyped,
  GetCreatorCollectionResponseDataHolderPerksToJSON,
} from './GetCreatorCollectionResponseDataHolderPerks.ts';
import {
  GetCreatorCollectionResponseDataLaunch,
  GetCreatorCollectionResponseDataLaunchFromJSON,
  GetCreatorCollectionResponseDataLaunchFromJSONTyped,
  GetCreatorCollectionResponseDataLaunchToJSON,
} from './GetCreatorCollectionResponseDataLaunch.ts';
import {
  GetCreatorCollectionResponseDataLaunchStats,
  GetCreatorCollectionResponseDataLaunchStatsFromJSON,
  GetCreatorCollectionResponseDataLaunchStatsFromJSONTyped,
  GetCreatorCollectionResponseDataLaunchStatsToJSON,
} from './GetCreatorCollectionResponseDataLaunchStats.ts';
import {
  GetCreatorCollectionResponseDataProblems,
  GetCreatorCollectionResponseDataProblemsFromJSON,
  GetCreatorCollectionResponseDataProblemsFromJSONTyped,
  GetCreatorCollectionResponseDataProblemsToJSON,
} from './GetCreatorCollectionResponseDataProblems.ts';
import {
  GetCreatorCollectionResponseDataSteps,
  GetCreatorCollectionResponseDataStepsFromJSON,
  GetCreatorCollectionResponseDataStepsFromJSONTyped,
  GetCreatorCollectionResponseDataStepsToJSON,
} from './GetCreatorCollectionResponseDataSteps.ts';
import {
  ListCreatorCreationsItemEarnings,
  ListCreatorCreationsItemEarningsFromJSON,
  ListCreatorCreationsItemEarningsFromJSONTyped,
  ListCreatorCreationsItemEarningsToJSON,
} from './ListCreatorCreationsItemEarnings.ts';

export interface GetCreatorCollectionResponseData {
  kind: GetCreatorCollectionResponseDataKindEnum;
  name: string;
  imageUrl?: string | null;
  chain?: string | null;
  contract?: string | null;
  launchId?: string | null;
  cardSetId?: string | null;
  stage: GetCreatorCollectionResponseDataStageEnum;
  steps: Array<GetCreatorCollectionResponseDataSteps>;
  launch?: GetCreatorCollectionResponseDataLaunch | null;
  launchStats?: GetCreatorCollectionResponseDataLaunchStats | null;
  dashboard?: GetCreatorCollectionResponseDataDashboard | null;
  cardSet?: GetCreatorCollectionResponseDataCardSet | null;
  /**
   * The creations in it: a card set's cards, or the creations a launch mints.
   */
  creations: Array<GetCreatorCollectionResponseDataCreations>;
  /**
   * Earnings of those creations, summed per unit (COSM/cash sales; on-chain mint revenue is `dashboard.mint`).
   */
  earnings: Array<ListCreatorCreationsItemEarnings>;
  holderPerks: Array<GetCreatorCollectionResponseDataHolderPerks>;
  actions: GetCreatorCollectionResponseDataActions;
  /**
   * Parts that could not be read, with why (the page shows each as a status line).
   */
  problems: Array<GetCreatorCollectionResponseDataProblems>;
}

export enum GetCreatorCollectionResponseDataKindEnum {
  CardSet = 'card_set',
  Launch = 'launch',
  Claim = 'claim'
}/**
*/
export enum GetCreatorCollectionResponseDataStageEnum {
  Live = 'live',
  Eligible = 'eligible',
  Designed = 'designed',
  Drafted = 'drafted',
  Deploying = 'deploying',
  Ended = 'ended'
}

export function GetCreatorCollectionResponseDataFromJSON(json: any): GetCreatorCollectionResponseData {
  return GetCreatorCollectionResponseDataFromJSONTyped(json, false);
}

export function GetCreatorCollectionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'name': json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'chain': !exists(json, 'chain') ? undefined : json['chain'],
    'contract': !exists(json, 'contract') ? undefined : json['contract'],
    'launchId': !exists(json, 'launchId') ? undefined : json['launchId'],
    'cardSetId': !exists(json, 'cardSetId') ? undefined : json['cardSetId'],
    'stage': json['stage'],
    'steps': ((json['steps'] as Array<any>).map(GetCreatorCollectionResponseDataStepsFromJSON)),
    'launch': !exists(json, 'launch') ? undefined : GetCreatorCollectionResponseDataLaunchFromJSON(json['launch']),
    'launchStats': !exists(json, 'launchStats') ? undefined : GetCreatorCollectionResponseDataLaunchStatsFromJSON(json['launchStats']),
    'dashboard': !exists(json, 'dashboard') ? undefined : GetCreatorCollectionResponseDataDashboardFromJSON(json['dashboard']),
    'cardSet': !exists(json, 'cardSet') ? undefined : GetCreatorCollectionResponseDataCardSetFromJSON(json['cardSet']),
    'creations': ((json['creations'] as Array<any>).map(GetCreatorCollectionResponseDataCreationsFromJSON)),
    'earnings': ((json['earnings'] as Array<any>).map(ListCreatorCreationsItemEarningsFromJSON)),
    'holderPerks': ((json['holderPerks'] as Array<any>).map(GetCreatorCollectionResponseDataHolderPerksFromJSON)),
    'actions': GetCreatorCollectionResponseDataActionsFromJSON(json['actions']),
    'problems': ((json['problems'] as Array<any>).map(GetCreatorCollectionResponseDataProblemsFromJSON)),
  };
}

export function GetCreatorCollectionResponseDataToJSON(value?: GetCreatorCollectionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'chain': value.chain,
    'contract': value.contract,
    'launchId': value.launchId,
    'cardSetId': value.cardSetId,
    'stage': value.stage,
    'steps': ((value.steps as Array<any>).map(GetCreatorCollectionResponseDataStepsToJSON)),
    'launch': GetCreatorCollectionResponseDataLaunchToJSON(value.launch),
    'launchStats': GetCreatorCollectionResponseDataLaunchStatsToJSON(value.launchStats),
    'dashboard': GetCreatorCollectionResponseDataDashboardToJSON(value.dashboard),
    'cardSet': GetCreatorCollectionResponseDataCardSetToJSON(value.cardSet),
    'creations': ((value.creations as Array<any>).map(GetCreatorCollectionResponseDataCreationsToJSON)),
    'earnings': ((value.earnings as Array<any>).map(ListCreatorCreationsItemEarningsToJSON)),
    'holderPerks': ((value.holderPerks as Array<any>).map(GetCreatorCollectionResponseDataHolderPerksToJSON)),
    'actions': GetCreatorCollectionResponseDataActionsToJSON(value.actions),
    'problems': ((value.problems as Array<any>).map(GetCreatorCollectionResponseDataProblemsToJSON)),
  };
}

