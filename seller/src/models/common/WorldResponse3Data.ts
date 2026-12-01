import { WorldResponse3DataEligibility, WorldResponse3DataEligibilityFromJSON, WorldResponse3DataEligibilityToJSON } from './WorldResponse3DataEligibility.ts';
export interface WorldResponse3Data {
	key: string;
	vote?: WorldResponse3DataVoteEnum;
	favorite: boolean;
	eligibility: WorldResponse3DataEligibility;
	up: number;
	down: number;
	thumbsUp?: number | null;
	favorites: number;
}
export enum WorldResponse3DataVoteEnum {
	Up = 'up',
	Down = 'down'
}
export function WorldResponse3DataFromJSON(json: any): WorldResponse3Data {
	return WorldResponse3DataFromJSONTyped(json, false);
}
export function WorldResponse3DataFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldResponse3Data {
	if (json == null) return json;
	return {
		'key': json['key'],
		'vote': json['vote'] ?? undefined,
		'favorite': json['favorite'],
		'eligibility': WorldResponse3DataEligibilityFromJSON(json['eligibility']),
		'up': json['up'],
		'down': json['down'],
		'thumbsUp': json['thumbsUp'] ?? undefined,
		'favorites': json['favorites'],
	};
}
export function WorldResponse3DataToJSON(value?: WorldResponse3Data | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'vote': value.vote,
		'favorite': value.favorite,
		'eligibility': WorldResponse3DataEligibilityToJSON(value.eligibility),
		'up': value.up,
		'down': value.down,
		'thumbsUp': value.thumbsUp,
		'favorites': value.favorites,
	};
}
