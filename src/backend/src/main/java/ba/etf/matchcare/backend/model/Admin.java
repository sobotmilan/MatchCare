package ba.etf.matchcare.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "admin")
@PrimaryKeyJoinColumn(name = "account_id")
public class Admin extends Account{
    public Admin() {
    }
}
