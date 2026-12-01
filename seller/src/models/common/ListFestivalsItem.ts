import { exists, mapValues } from '../../runtime.ts';
export interface ListFestivalsItem {
  id: string;
  title: string;
  tagline?: string | null;
  decor: ListFestivalsItemDecorEnum;
  startsAt: string;
  endsAt: string;
  cancelledAt?: string | null;
}

export enum ListFestivalsItemDecorEnum {
  Fair = 'fair',
  Valentine = 'valentine',
  Spring = 'spring',
  Summer = 'summer',
  School = 'school',
  Halloween = 'halloween',
  Holiday = 'holiday',
  Winter = 'winter'
}

export function ListFestivalsItemFromJSON(json: any): ListFestivalsItem {
  return ListFestivalsItemFromJSONTyped(json, false);
}

export function ListFestivalsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFestivalsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'tagline': !exists(json, 'tagline') ? undefined : json['tagline'],
    'decor': json['decor'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'cancelledAt': !exists(json, 'cancelledAt') ? undefined : json['cancelledAt'],
  };
}

export function ListFestivalsItemToJSON(value?: ListFestivalsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'tagline': value.tagline,
    'decor': value.decor,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'cancelledAt': value.cancelledAt,
  };
}

