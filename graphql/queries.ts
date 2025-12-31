import { gql } from "@apollo/client";

export const EVENTS_QUERY = gql`
  query Events($page: Int, $limit: Int, $upcoming: Boolean) {
    events(status: PUBLISHED, upcoming: $upcoming, page: $page, limit: $limit) {
      events {
        id
        title
        description
        date
        location
        capacity
        participantCount
      }
      pagination {
        page
        total
        totalPages
      }
    }
  }
`;

export const EVENT_QUERY = gql`
  query Event($id: ID!) {
    event(id: $id) {
      id
      title
      description
      date
      venueId
      venueName
      location
      capacity
      participantCount
    }
  }
`;

export const ME_QUERY = gql`
  query Me {
    me {
      id
      email
      name
      role
    }
  }
`;
