import { gql } from "@apollo/client";

export const REGISTER_MUTATION = gql`
  mutation Register($email: String!, $password: String!, $name: String!) {
    register(
      input: {
        email: $email
        password: $password
        name: $name
        role: USER
      }
    ) {
      user {
        id
        email
        name
        role
      }
      token
    }
  }
`;

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(input: { email: $email, password: $password }) {
      user {
        id
        email
        name
        role
      }
      token
    }
  }
`;

export const REGISTER_EVENT_MUTATION = gql`
  mutation RegisterForEvent($eventId: ID!) {
    registerForEvent(eventId: $eventId) {
      id
      eventId
      registeredAt
    }
  }
`;
