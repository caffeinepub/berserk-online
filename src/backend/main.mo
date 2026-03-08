import Text "mo:core/Text";
import Blob "mo:core/Blob";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import OutCall "http-outcalls/outcall";

actor {
  type Lead = {
    id : Nat;
    name : Text;
    phone : Text;
    email : Text;
    tariff : Text;
    language : Text;
    timestamp : Int;
  };

  module Lead {
    public func compare(lead1 : Lead, lead2 : Lead) : Order.Order {
      Nat.compare(lead1.id, lead2.id);
    };
  };

  let leads = Map.empty<Nat, Lead>();
  var nextId = 0;

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public shared ({ caller }) func submitLead(name : Text, phone : Text, email : Text, tariff : Text, language : Text, timestamp : Int) : async () {
    if (name.isEmpty() or phone.isEmpty()) {
      Runtime.trap("Name and phone are required");
    };

    let id = nextId;
    nextId += 1;

    let lead : Lead = {
      id;
      name;
      phone;
      email;
      tariff;
      language;
      timestamp;
    };

    leads.add(id, lead);

    let message = "🎯 New Lead — BERSERK Online\nName: " # name # "\nPhone: " # phone # "\nEmail: " # email # "\nTariff: " # tariff # "\nLanguage: " # language;

    let postBody = "{\"chat_id\": \"7578845266\", \"text\": \"" # message # "\", \"parse_mode\": \"HTML\"}";

    let url = "https://api.telegram.org/bot8430279851:AAGL8DVYY3uio_Re-xBjkEYIPBv2jyPbFvY/sendMessage";
    ignore await OutCall.httpPostRequest(
      url,
      [
        { name = "Content-Type"; value = "application/json" },
      ],
      postBody,
      transform,
    );
  };

  public query ({ caller }) func getLeads() : async [Lead] {
    leads.values().toArray().sort();
  };

  public shared ({ caller }) func clearAllLeads() : async () {
    leads.clear();
  };

  public query ({ caller }) func getLeadCount() : async Nat {
    leads.size();
  };
};
