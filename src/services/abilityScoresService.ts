import { CLIENT_ID } from '../config/env';
import { apiRequest } from './api';

export function getAbilityScores() {
  return apiRequest({
    path: '/structure',
    params: {
      clientId: CLIENT_ID,
      includeEntityData: 'true',
      recursive: 'true',
      types: 'Actor',
    },
  });
}
