package ba.etf.matchcare.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "user")
@PrimaryKeyJoinColumn(name = "account_id")
public class User extends Account {

    @Column(length = 255)
    private String pfp;

    @Column(nullable = false, length = 45)
    private String location;

    @Column(columnDefinition = "TEXT")
    private String bio;

    public User() {
    }

    public String getPfp() {
        return pfp;
    }

    public void setPfp(String pfp) {
        this.pfp = pfp;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
    }
}