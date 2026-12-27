import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.util.LinkedHashMap;
import java.util.Map;

/** REST API: GET /phong và GET /phong/{ma}. */
public class PhongRest {
    public static void main(String[] args) throws IOException {
        Map<String, String> ds = new LinkedHashMap<>();
        ds.put("P101", "{\"ma\":\"P101\",\"loai\":\"Don\",\"gia\":400000,\"trong\":true}");
        ds.put("P102", "{\"ma\":\"P102\",\"loai\":\"Doi\",\"gia\":600000,\"trong\":false}");
        ds.put("P201", "{\"ma\":\"P201\",\"loai\":\"VIP\",\"gia\":1200000,\"trong\":true}");

        HttpServer sv = HttpServer.create(new InetSocketAddress(8081), 0);
        sv.createContext("/phong", ex -> {
            String path = ex.getRequestURI().getPath();
            int code = 404;
            String out = "{\"loi\":\"Khong tim thay\"}";

            if (!ex.getRequestMethod().equals("GET")) {
                code = 405;
                out = "{\"loi\":\"Chi ho tro GET\"}";
                ex.getResponseHeaders().set("Allow", "GET");
            } else if (path.equals("/phong")) {
                code = 200;
                out = "[" + String.join(",", ds.values()) + "]";
            } else if (path.startsWith("/phong/")) {
                String phong = ds.get(path.substring("/phong/".length()));
                if (phong != null) { code = 200; out = phong; }
            }

            byte[] res = out.getBytes("UTF-8");
            ex.getResponseHeaders().set("Content-Type", "application/json; charset=utf-8");
            ex.sendResponseHeaders(code, res.length);
            try (OutputStream os = ex.getResponseBody()) { os.write(res); }
        });
        sv.start();
        System.out.println("REST: http://localhost:8081/phong");
    }
}
