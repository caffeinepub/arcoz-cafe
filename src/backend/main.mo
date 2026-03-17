import Map "mo:core/Map";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";

actor {
  type Reservation = {
    id : Nat;
    name : Text;
    phone : Text;
    date : Text;
    time : Text;
    guests : Nat;
    timestamp : Time.Time;
    status : Status;
  };

  type Status = {
    #pending;
    #confirmed;
    #cancelled;
  };

  module Reservation {
    public func compare(a : Reservation, b : Reservation) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  var nextId = 0;
  let reservations = Map.empty<Nat, Reservation>();

  public shared ({ caller }) func makeReservation(name : Text, phone : Text, date : Text, time : Text, guests : Nat) : async Nat {
    let reservation : Reservation = {
      id = nextId;
      name;
      phone;
      date;
      time;
      guests;
      timestamp = Time.now();
      status = #pending;
    };
    reservations.add(nextId, reservation);
    nextId += 1;
    reservation.id;
  };

  public query ({ caller }) func getReservations() : async [Reservation] {
    reservations
      .values()
      .toArray()
      .sort();
  };

  public shared ({ caller }) func updateReservationStatus(id : Nat, status : Status) : async () {
    switch (reservations.get(id)) {
      case (null) { Runtime.trap("Reservation not found") };
      case (?reservation) {
        let updatedReservation = {
          reservation with
          status
        };
        reservations.add(id, updatedReservation);
      };
    };
  };

  public query ({ caller }) func getReservation(id : Nat) : async ?Reservation {
    reservations.get(id);
  };
};
