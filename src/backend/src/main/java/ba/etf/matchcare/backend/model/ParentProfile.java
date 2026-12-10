package ba.etf.matchcare.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "parent_profile")
@PrimaryKeyJoinColumn(name = "account_id")
public class ParentProfile extends User {

    public ParentProfile() {
    }
}
