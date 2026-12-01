import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorItemModelsItemReportLines,
  ListCreatorItemModelsItemReportLinesFromJSON,
  ListCreatorItemModelsItemReportLinesFromJSONTyped,
  ListCreatorItemModelsItemReportLinesToJSON,
} from './ListCreatorItemModelsItemReportLines.ts';
import {
  ListCreatorItemModelsItemReportMeshes,
  ListCreatorItemModelsItemReportMeshesFromJSON,
  ListCreatorItemModelsItemReportMeshesFromJSONTyped,
  ListCreatorItemModelsItemReportMeshesToJSON,
} from './ListCreatorItemModelsItemReportMeshes.ts';
import {
  ListCreatorItemModelsItemReportSuggestions,
  ListCreatorItemModelsItemReportSuggestionsFromJSON,
  ListCreatorItemModelsItemReportSuggestionsFromJSONTyped,
  ListCreatorItemModelsItemReportSuggestionsToJSON,
} from './ListCreatorItemModelsItemReportSuggestions.ts';
import {
  ListCreatorItemModelsItemReportSummary,
  ListCreatorItemModelsItemReportSummaryFromJSON,
  ListCreatorItemModelsItemReportSummaryFromJSONTyped,
  ListCreatorItemModelsItemReportSummaryToJSON,
} from './ListCreatorItemModelsItemReportSummary.ts';

export interface ListCreatorItemModelsItemReport {
  use: ListCreatorItemModelsItemReportUseEnum;
  summary: ListCreatorItemModelsItemReportSummary;
  /**
   * Per-mesh triangles, heaviest first (top 10).
   */
  meshes: Array<ListCreatorItemModelsItemReportMeshes>;
  joints: number;
  lines: Array<ListCreatorItemModelsItemReportLines>;
  /**
   * Hard problems that are not a number against a limit (external URIs, rig).
   */
  problems: Array<string>;
  suggestions: Array<ListCreatorItemModelsItemReportSuggestions>;
  /**
   * Fits phone AND desktop and has no problems: can be submitted.
   */
  ok: boolean;
  fitsPhone: boolean;
  fitsDesktop: boolean;
}

export enum ListCreatorItemModelsItemReportUseEnum {
  Wearable = 'wearable',
  Prop = 'prop'
}

export function ListCreatorItemModelsItemReportFromJSON(json: any): ListCreatorItemModelsItemReport {
  return ListCreatorItemModelsItemReportFromJSONTyped(json, false);
}

export function ListCreatorItemModelsItemReportFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemModelsItemReport {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'use': json['use'],
    'summary': ListCreatorItemModelsItemReportSummaryFromJSON(json['summary']),
    'meshes': ((json['meshes'] as Array<any>).map(ListCreatorItemModelsItemReportMeshesFromJSON)),
    'joints': json['joints'],
    'lines': ((json['lines'] as Array<any>).map(ListCreatorItemModelsItemReportLinesFromJSON)),
    'problems': json['problems'],
    'suggestions': ((json['suggestions'] as Array<any>).map(ListCreatorItemModelsItemReportSuggestionsFromJSON)),
    'ok': json['ok'],
    'fitsPhone': json['fitsPhone'],
    'fitsDesktop': json['fitsDesktop'],
  };
}

export function ListCreatorItemModelsItemReportToJSON(value?: ListCreatorItemModelsItemReport | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'use': value.use,
    'summary': ListCreatorItemModelsItemReportSummaryToJSON(value.summary),
    'meshes': ((value.meshes as Array<any>).map(ListCreatorItemModelsItemReportMeshesToJSON)),
    'joints': value.joints,
    'lines': ((value.lines as Array<any>).map(ListCreatorItemModelsItemReportLinesToJSON)),
    'problems': value.problems,
    'suggestions': ((value.suggestions as Array<any>).map(ListCreatorItemModelsItemReportSuggestionsToJSON)),
    'ok': value.ok,
    'fitsPhone': value.fitsPhone,
    'fitsDesktop': value.fitsDesktop,
  };
}

