
package incident_management;

import incident_management.repository.IncidentRepository;
import incident_management.repository.UserRepository;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class IncidentController {

    private final IncidentRepository incidentRepository;
    private final UserRepository userRepository;

    public IncidentController(
            IncidentRepository incidentRepository,
            UserRepository userRepository) {

        this.incidentRepository = incidentRepository;
        this.userRepository = userRepository;
    }

    // Get currently logged-in user
    private User getCurrentUser(Authentication authentication) {

        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "User not found"
                ));
    }

    // Check whether logged-in user is an admin
    private boolean isAdmin(Authentication authentication) {

        return authentication.getAuthorities().stream()
                .anyMatch(authority ->
                        authority.getAuthority().equals("ROLE_ADMIN"));
    }

    // Create a new incident
    @PostMapping("/incidents")
    public ResponseEntity<Incident> createIncident(
            @Valid @RequestBody Incident incident,
            Authentication authentication) {

        User user = getCurrentUser(authentication);

        incident.setUser(user);
        incident.setCustomerName(user.getName());

        Incident savedIncident = incidentRepository.save(incident);

        return new ResponseEntity<>(
                savedIncident,
                HttpStatus.CREATED
        );
    }

    // Get incidents
    @GetMapping("/incidents")
    public List<Incident> getAllIncidents(
            Authentication authentication) {

        if (isAdmin(authentication)) {
            return incidentRepository.findAll();
        }

        User user = getCurrentUser(authentication);

        return incidentRepository.findByUserId(user.getId());
    }

    // Get a particular incident
    @GetMapping("/incidents/{id}")
    public ResponseEntity<Incident> getIncidentById(
            @PathVariable Long id,
            Authentication authentication) {

        return incidentRepository.findById(id)
                .filter(incident ->
                        isAdmin(authentication) ||
                        (incident.getUser() != null &&
                         incident.getUser().getId().equals(
                                 getCurrentUser(authentication).getId()
                         ))
                )
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Update incident - Admin only
    @PutMapping("/incidents/{id}")
    public ResponseEntity<Incident> updateIncident(
            @PathVariable Long id,
            @Valid @RequestBody Incident updatedIncident,
            Authentication authentication) {

        if (!isAdmin(authentication)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only admins can update incidents"
            );
        }

        return incidentRepository.findById(id)
                .map(existingIncident -> {

                    existingIncident.setIssueType(updatedIncident.getIssueType());
                    existingIncident.setDescription(updatedIncident.getDescription());
                    existingIncident.setStatus(updatedIncident.getStatus());

                    Incident savedIncident =
                            incidentRepository.save(existingIncident);

                    return ResponseEntity.ok(savedIncident);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete incident - Admin only
    @DeleteMapping("/incidents/{id}")
    public ResponseEntity<Void> deleteIncident(
            @PathVariable Long id,
            Authentication authentication) {

        if (!isAdmin(authentication)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only admins can delete incidents"
            );
        }

        if (!incidentRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        incidentRepository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}
