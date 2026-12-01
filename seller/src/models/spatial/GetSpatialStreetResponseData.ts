import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialStreetResponseDataDecor,
  GetSpatialStreetResponseDataDecorFromJSON,
  GetSpatialStreetResponseDataDecorFromJSONTyped,
  GetSpatialStreetResponseDataDecorToJSON,
} from './GetSpatialStreetResponseDataDecor.ts';
import {
  GetSpatialStreetResponseDataLife,
  GetSpatialStreetResponseDataLifeFromJSON,
  GetSpatialStreetResponseDataLifeFromJSONTyped,
  GetSpatialStreetResponseDataLifeToJSON,
} from './GetSpatialStreetResponseDataLife.ts';
import {
  GetSpatialStreetResponseDataPlots,
  GetSpatialStreetResponseDataPlotsFromJSON,
  GetSpatialStreetResponseDataPlotsFromJSONTyped,
  GetSpatialStreetResponseDataPlotsToJSON,
} from './GetSpatialStreetResponseDataPlots.ts';

export interface GetSpatialStreetResponseData {
  plots: Array<GetSpatialStreetResponseDataPlots>;
  decor?: GetSpatialStreetResponseDataDecor | null;
  life?: GetSpatialStreetResponseDataLife | null;
  slug: string;
  name: string;
  admission: string;
  plotCount: number;
  occupied: number;
  /**
   * A platform street (no owner) — Main Street.
   */
  platform: boolean;
}

export function GetSpatialStreetResponseDataFromJSON(json: any): GetSpatialStreetResponseData {
  return GetSpatialStreetResponseDataFromJSONTyped(json, false);
}

export function GetSpatialStreetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'plots': ((json['plots'] as Array<any>).map(GetSpatialStreetResponseDataPlotsFromJSON)),
    'decor': !exists(json, 'decor') ? undefined : GetSpatialStreetResponseDataDecorFromJSON(json['decor']),
    'life': !exists(json, 'life') ? undefined : GetSpatialStreetResponseDataLifeFromJSON(json['life']),
    'slug': json['slug'],
    'name': json['name'],
    'admission': json['admission'],
    'plotCount': json['plotCount'],
    'occupied': json['occupied'],
    'platform': json['platform'],
  };
}

export function GetSpatialStreetResponseDataToJSON(value?: GetSpatialStreetResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'plots': ((value.plots as Array<any>).map(GetSpatialStreetResponseDataPlotsToJSON)),
    'decor': GetSpatialStreetResponseDataDecorToJSON(value.decor),
    'life': GetSpatialStreetResponseDataLifeToJSON(value.life),
    'slug': value.slug,
    'name': value.name,
    'admission': value.admission,
    'plotCount': value.plotCount,
    'occupied': value.occupied,
    'platform': value.platform,
  };
}

