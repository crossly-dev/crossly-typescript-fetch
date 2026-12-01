import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceExperimentsItemGuardrails,
  ListWorldExperienceExperimentsItemGuardrailsFromJSON,
  ListWorldExperienceExperimentsItemGuardrailsFromJSONTyped,
  ListWorldExperienceExperimentsItemGuardrailsToJSON,
} from './ListWorldExperienceExperimentsItemGuardrails.ts';
import {
  ListWorldExperienceExperimentsItemTargeting,
  ListWorldExperienceExperimentsItemTargetingFromJSON,
  ListWorldExperienceExperimentsItemTargetingFromJSONTyped,
  ListWorldExperienceExperimentsItemTargetingToJSON,
} from './ListWorldExperienceExperimentsItemTargeting.ts';
import {
  ListWorldExperienceExperimentsItemVariants,
  ListWorldExperienceExperimentsItemVariantsFromJSON,
  ListWorldExperienceExperimentsItemVariantsFromJSONTyped,
  ListWorldExperienceExperimentsItemVariantsToJSON,
} from './ListWorldExperienceExperimentsItemVariants.ts';

export interface ListWorldExperienceExperimentsItem {
  id: string;
  key: string;
  name: string;
  hypothesis: string;
  status: ListWorldExperienceExperimentsItemStatusEnum;
  variants: Array<ListWorldExperienceExperimentsItemVariants>;
  holdoutPct: number;
  targeting: ListWorldExperienceExperimentsItemTargeting;
  primaryMetric: string;
  guardrails: Array<ListWorldExperienceExperimentsItemGuardrails>;
  minDays: number;
  startedAt?: string | null;
  stoppedAt?: string | null;
  stopReason?: string | null;
  winner?: string | null;
  verdict?: { [key: string]: any; } | null;
}

export enum ListWorldExperienceExperimentsItemStatusEnum {
  Draft = 'draft',
  Running = 'running',
  Stopped = 'stopped',
  Shipped = 'shipped'
}

export function ListWorldExperienceExperimentsItemFromJSON(json: any): ListWorldExperienceExperimentsItem {
  return ListWorldExperienceExperimentsItemFromJSONTyped(json, false);
}

export function ListWorldExperienceExperimentsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceExperimentsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'key': json['key'],
    'name': json['name'],
    'hypothesis': json['hypothesis'],
    'status': json['status'],
    'variants': ((json['variants'] as Array<any>).map(ListWorldExperienceExperimentsItemVariantsFromJSON)),
    'holdoutPct': json['holdoutPct'],
    'targeting': ListWorldExperienceExperimentsItemTargetingFromJSON(json['targeting']),
    'primaryMetric': json['primaryMetric'],
    'guardrails': ((json['guardrails'] as Array<any>).map(ListWorldExperienceExperimentsItemGuardrailsFromJSON)),
    'minDays': json['minDays'],
    'startedAt': !exists(json, 'startedAt') ? undefined : json['startedAt'],
    'stoppedAt': !exists(json, 'stoppedAt') ? undefined : json['stoppedAt'],
    'stopReason': !exists(json, 'stopReason') ? undefined : json['stopReason'],
    'winner': !exists(json, 'winner') ? undefined : json['winner'],
    'verdict': !exists(json, 'verdict') ? undefined : json['verdict'],
  };
}

export function ListWorldExperienceExperimentsItemToJSON(value?: ListWorldExperienceExperimentsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'key': value.key,
    'name': value.name,
    'hypothesis': value.hypothesis,
    'status': value.status,
    'variants': ((value.variants as Array<any>).map(ListWorldExperienceExperimentsItemVariantsToJSON)),
    'holdoutPct': value.holdoutPct,
    'targeting': ListWorldExperienceExperimentsItemTargetingToJSON(value.targeting),
    'primaryMetric': value.primaryMetric,
    'guardrails': ((value.guardrails as Array<any>).map(ListWorldExperienceExperimentsItemGuardrailsToJSON)),
    'minDays': value.minDays,
    'startedAt': value.startedAt,
    'stoppedAt': value.stoppedAt,
    'stopReason': value.stopReason,
    'winner': value.winner,
    'verdict': value.verdict,
  };
}

