package ba.etf.matchcare.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "parent_profile")
@PrimaryKeyJoinColumn(name = "user_account_id")
public class ParentProfile extends User {

    public ParentProfile() {
    }
}
