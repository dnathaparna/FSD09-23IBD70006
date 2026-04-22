@RestController
@RequestMapping("/api/products")
public class ProductController {

    @GetMapping
    public List<Product> getProducts() {
        return List.of(
            new Product(1, "Laptop", 50000),
            new Product(2, "Phone", 20000)
        );
    }

    @PostMapping
    public ResponseEntity<?> addProduct(@RequestBody Product product) {
        return ResponseEntity.status(HttpStatus.CREATED).body(product);
    }
}
