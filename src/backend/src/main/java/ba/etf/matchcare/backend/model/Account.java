package ba.etf.matchcare.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "account")
@Inheritance(strategy = InheritanceType.JOINED)
public class Account {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, unique = true, length = 45)
    private String email;

    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @Column(length = 45)
    private String status;

    @Column(name = "first_name", length = 55)
    private String firstName;

    @Column(name = "last_name", length = 55)
    private String lastName;

    // Prazan konstruktor (obavezan za JPA)
    public Account() {
    }

    // Getteri i Setteri za ova polja...
}