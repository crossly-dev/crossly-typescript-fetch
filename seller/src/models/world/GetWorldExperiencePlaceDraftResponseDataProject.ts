import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceDraftResponseDataProjectPlace,
  GetWorldExperiencePlaceDraftResponseDataProjectPlaceFromJSON,
  GetWorldExperiencePlaceDraftResponseDataProjectPlaceFromJSONTyped,
  GetWorldExperiencePlaceDraftResponseDataProjectPlaceToJSON,
} from './GetWorldExperiencePlaceDraftResponseDataProjectPlace.ts';
import {
  GetWorldExperiencePlaceDraftResponseDataProjectWorld,
  GetWorldExperiencePlaceDraftResponseDataProjectWorldFromJSON,
  GetWorldExperiencePlaceDraftResponseDataProjectWorldFromJSONTyped,
  GetWorldExperiencePlaceDraftResponseDataProjectWorldToJSON,
} from './GetWorldExperiencePlaceDraftResponseDataProjectWorld.ts';
import {
  PathText,
  PathTextFromJSON,
  PathTextFromJSONTyped,
  PathTextToJSON,
} from '../common/PathText.ts';

export interface GetWorldExperiencePlaceDraftResponseDataProject {
  /**
   * Other project files carried through untouched (paths outside world.json / place.json).
   */
  files?: Array<PathText> | null;
  world: GetWorldExperiencePlaceDraftResponseDataProjectWorld;
  place: GetWorldExperiencePlaceDraftResponseDataProjectPlace;
}

export function GetWorldExperiencePlaceDraftResponseDataProjectFromJSON(json: any): GetWorldExperiencePlaceDraftResponseDataProject {
  return GetWorldExperiencePlaceDraftResponseDataProjectFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceDraftResponseDataProjectFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceDraftResponseDataProject {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'files': !exists(json, 'files') ? undefined : (json['files'] === null ? null : (json['files'] as Array<any>).map(PathTextFromJSON)),
    'world': GetWorldExperiencePlaceDraftResponseDataProjectWorldFromJSON(json['world']),
    'place': GetWorldExperiencePlaceDraftResponseDataProjectPlaceFromJSON(json['place']),
  };
}

export function GetWorldExperiencePlaceDraftResponseDataProjectToJSON(value?: GetWorldExperiencePlaceDraftResponseDataProject | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'files': value.files === undefined ? undefined : (value.files === null ? null : (value.files as Array<any>).map(PathTextToJSON)),
    'world': GetWorldExperiencePlaceDraftResponseDataProjectWorldToJSON(value.world),
    'place': GetWorldExperiencePlaceDraftResponseDataProjectPlaceToJSON(value.place),
  };
}

